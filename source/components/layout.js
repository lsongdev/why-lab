// Reorganized from the original local reference build; see source/README.md.
import { element as P } from "../engine/dom.js";
import {
  uiText as H,
  currentLanguage as mi,
  languageDetector as pi,
  linkForLanguage as gi,
  lessonPath as si,
} from "../locales/index.js";
import { soundEffects as W } from "../audio/effects.js";
import { as, os, ss, prepareSpeech } from "../audio/speech.js";
import { i18n as N } from "../vendor/i18next.js";

var ds = `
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

var fs = class {
  el;
  textEl;
  moreEl;
  bubble;
  timer = 0;
  finishTyping = null;
  tapResolve = null;
  constructor() {
    let e = P(`div`, { class: `owl`, html: ds });
    ((this.textEl = P(`p`)),
      (this.moreEl = P(`span`, { class: `more` }, H(`tapMe`))),
      (this.bubble = P(
        `div`,
        { class: `bubble empty` },
        this.textEl,
        this.moreEl,
      )),
      (this.el = P(`div`, { class: `owl-wrap` }, e, this.bubble)),
      e.addEventListener(`pointerdown`, () => {
        (e.classList.remove(`hop`),
          e.offsetWidth,
          e.classList.add(`hop`),
          W.tap(),
          this.advance());
      }),
      this.bubble.addEventListener(`pointerdown`, () => this.advance()));
  }
  advance() {
    this.finishTyping
      ? this.finishTyping()
      : this.tapResolve && this.tapResolve();
  }
  say(e) {
    if (
      (clearInterval(this.timer),
      (this.finishTyping = null),
      (this.tapResolve = null),
      this.moreEl.classList.remove(`show`),
      this.bubble.classList.toggle(`empty`, !e),
      (this.textEl.textContent = ``),
      !e)
    )
      return (as(), Promise.resolve());
    os(e);
    let t = [...e],
      n = document.createTextNode(``),
      r = P(`span`, { class: `rest` }, e);
    this.textEl.replaceChildren(n, r);
    let i = mi() === `zh` ? 55 : 26;
    return new Promise((a) => {
      let o = 0,
        s = () => {
          (clearInterval(this.timer),
            (this.textEl.textContent = e),
            (this.finishTyping = null),
            a());
        };
      ((this.finishTyping = s),
        (this.timer = window.setInterval(() => {
          (o++,
            (n.data = t.slice(0, o).join(``)),
            (r.textContent = t.slice(o).join(``)),
            o % 2 && !ss() && W.blip(),
            o >= t.length && s());
        }, i)));
    });
  }
  async talk(e) {
    for (let t = 0; t < e.length; t++) {
      const typing = this.say(e[t]);
      if (t < e.length - 1) prepareSpeech(e[t+1]);
      await typing;
      if (t < e.length - 1) await this.waitTap();
    }
  }
  waitTap() {
    return (
      this.moreEl.classList.add(`show`),
      new Promise((e) => {
        this.tapResolve = () => {
          ((this.tapResolve = null), this.moreEl.classList.remove(`show`), e());
        };
      })
    );
  }
  destroy() {
    (clearInterval(this.timer), as());
  }
};

var ps = (e) => ds.replace(/owl-eye-/g, `${e}-eye-`);

var ms = (e, t) => P(`a`, { href: e, target: `_blank`, rel: `noopener` }, t);

var hs = () => ms(`https://x.com/lvwzhen`, `@lvwzhen`);

function gs() {
  let e = (e, t, n) =>
    P(
      `button`,
      {
        type: `button`,
        "data-lang": e,
        lang: e,
        "aria-label": n,
        "aria-pressed": String(e === mi()),
        onClick: () =>
          e !== mi() &&
          (function (e) {
            try {
              pi.cacheUserLanguage(e, [`localStorage`]);
            } catch {}
            N.changeLanguage(e);
          })(e),
      },
      t,
    );
  return P(
    `div`,
    { class: `lang`, role: `group`, "aria-label": H(`language`) },
    e(`zh`, `中`, `中文`),
    e(`en`, `EN`, `English`),
  );
}

function _s(e, t, ...n) {
  let r = P(`a`, { class: `nav-link`, href: gi(`/about`) }, H(`about`));
  t === `about` && r.setAttribute(`aria-current`, `page`);
  let i = P(
    `div`,
    { class: `home` },
    P(
      `div`,
      { class: `home-inner` },
      P(
        `header`,
        { class: `home-head` },
        P(
          `a`,
          { class: `brand`, href: gi(`/`) },
          P(`div`, { class: `home-owl`, html: ps(`home`) }),
          P(`div`, { class: `logo`, html: `Why <span>Lab</span>` }),
        ),
        P(`nav`, {}, r, gs()),
        t === `home` ? P(`p`, { class: `tagline` }, H(`tagline`)) : null,
      ),
      P(`main`, {}, ...n),
      P(
        `footer`,
        { class: `home-foot` },
        P(`div`, {}, `Why Lab · `, H(`basedOn`), ms(`https://www.teach-anything.com`, `Teach Anything`), ` (`, hs(), `)`),
      ),
    ),
  );
  return (e.append(i), { destroy: () => i.remove() });
}

function ec(e, t) {
  return _s(
    e,
    `about`,
    P(
      `article`,
      { class: `about` },
      P(
        `div`,
        {},
        P(`h1`, {}, H(`aboutLead`)),
        ...H(`aboutBody`).map((e) => P(`p`, {}, e)),
        t ? P(`a`, { class: `btn`, href: gi(si(t.id)) }, H(`aboutPlay`)) : null,
        P(
          `section`,
          {},
          P(`h2`, {}, H(`aboutAuthorHead`)),
          P(`p`, {}, H(`aboutAuthor`)[0], P(`br`), H(`aboutAuthor`)[1], hs()),
        ),
      ),
      P(`div`, {
        class: `about-owl`,
        "aria-hidden": `true`,
        html: ps(`about`),
      }),
    ),
  );
}

export { fs as OwlNarrator, ds as owlSvg, _s, ec };
