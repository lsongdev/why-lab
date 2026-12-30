import { element } from "../engine/dom.js";
import { uiText, currentLanguage } from "../locales/index.js";
import { soundEffects } from "../audio/effects.js";
import { stopSpeech, speak, hasSpeech, prepareSpeech } from "../audio/speech.js";

export const owlSvg = `
<svg viewBox="0 0 120 132" aria-hidden="true">
  <defs>
    <clipPath id="owl-eye-l"><circle cx="42" cy="52" r="18"/></clipPath>
    <clipPath id="owl-eye-r"><circle cx="78" cy="52" r="18"/></clipPath>
  </defs>
  <path d="M28 34 L20 6 L48 24 Z" fill="#6a4fd0"/>
  <path d="M92 34 L100 6 L72 24 Z" fill="#6a4fd0"/>
  <ellipse cx="18" cy="84" rx="11" ry="24" fill="#6a4fd0" class="owl-wing-l"/>
  <ellipse cx="102" cy="84" rx="11" ry="24" fill="#6a4fd0" class="owl-wing-r"/>
  <ellipse cx="60" cy="74" rx="45" ry="52" fill="#8f6ff0"/>
  <ellipse cx="60" cy="94" rx="29" ry="30" fill="#d6c9ff"/>
  <path d="M46 88 q4 4 8 0 M58 96 q4 4 8 0 M48 104 q4 4 8 0 M62 108 q3 3 6 0" stroke="#b6a3f5" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <circle cx="42" cy="52" r="19" fill="#fff"/>
  <circle cx="78" cy="52" r="19" fill="#fff"/>
  <circle cx="45" cy="54" r="9" fill="#1d1640"/>
  <circle cx="81" cy="54" r="9" fill="#1d1640"/>
  <circle cx="48" cy="50" r="3.2" fill="#fff"/>
  <circle cx="84" cy="50" r="3.2" fill="#fff"/>
  <g clip-path="url(#owl-eye-l)"><rect class="owl-lid" x="22" y="32" width="40" height="40" fill="#7d5ee6"/></g>
  <g clip-path="url(#owl-eye-r)"><rect class="owl-lid" x="58" y="32" width="40" height="40" fill="#7d5ee6"/></g>
  <path d="M54 64 L66 64 L60 75 Z" fill="#ffb627"/>
  <ellipse cx="46" cy="126" rx="9" ry="4.5" fill="#ffb627"/>
  <ellipse cx="74" cy="126" rx="9" ry="4.5" fill="#ffb627"/>
  <path d="M30 18 Q60 0 90 18 L86 26 Q60 12 34 26 Z" fill="#ff6b9a"/>
  <circle cx="60" cy="9" r="5" fill="#ffd23f"/>
</svg>`;


/** Imperative narrator used by the scene engine. Owns the typing and tap lifecycle. */
export class OwlNarrator {
  timer = 0;
  finishTyping = null;
  tapResolve = null;

  constructor() {
    const owl = element("div", { class: "owl", html: owlSvg });
    this.textEl = element("p");
    this.moreEl = element("span", { class: "more" }, uiText("tapMe"));
    this.bubble = element("div", { class: "bubble empty" }, this.textEl, this.moreEl);
    this.el = element("div", { class: "owl-wrap" }, owl, this.bubble);

    owl.addEventListener("pointerdown", () => {
      owl.classList.remove("hop");
      void owl.offsetWidth;
      owl.classList.add("hop");
      soundEffects.tap();
      this.advance();
    });
    this.bubble.addEventListener("pointerdown", () => this.advance());
  }

  advance() {
    if (this.finishTyping) this.finishTyping();
    else this.tapResolve?.();
  }

  say(text) {
    clearInterval(this.timer);
    this.finishTyping = null;
    this.tapResolve = null;
    this.moreEl.classList.remove("show");
    this.bubble.classList.toggle("empty", !text);
    this.textEl.textContent = "";
    if (!text) {
      stopSpeech();
      return Promise.resolve();
    }
    speak(text);
    const characters = [...text];
    const visible = document.createTextNode("");
    const remaining = element("span", { class: "rest" }, text);
    this.textEl.replaceChildren(visible, remaining);
    const typingInterval = currentLanguage() === "zh" ? 55 : 26;
    let index = 0;
    return new Promise(resolve => {
      const finish = () => {
        clearInterval(this.timer);
        this.textEl.textContent = text;
        this.finishTyping = null;
        resolve();
      };
      this.finishTyping = finish;
      this.timer = window.setInterval(() => {
        index++;
        visible.data = characters.slice(0, index).join("");
        remaining.textContent = characters.slice(index).join("");
        if (index % 2 && !hasSpeech()) soundEffects.blip();
        if (index >= characters.length) finish();
      }, typingInterval);
    });
  }

  async talk(lines) {
    for (let index = 0; index < lines.length; index++) {
      const typing = this.say(lines[index]);
      if (index + 1 < lines.length) prepareSpeech(lines[index + 1]);
      await typing;
      if (index + 1 < lines.length) await this.waitTap();
    }
  }

  waitTap() {
    this.moreEl.classList.add("show");
    return new Promise(resolve => {
      this.tapResolve = () => {
        this.tapResolve = null;
        this.moreEl.classList.remove("show");
        resolve();
      };
    });
  }

  destroy() {
    clearInterval(this.timer);
    this.finishTyping = null;
    this.tapResolve = null;
    stopSpeech();
  }
}

export function scopedOwlSvg(id) {
  return owlSvg.replace(/owl-eye-/g, `${id}-eye-`);
}
