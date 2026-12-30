// Reorganized from the original local reference build; see README.md.
import { OwlNarrator } from "../components/owl.js";
import { lessonText as _i, uiText as H } from "../locales/index.js";
import { ia, da, fa, soundEffects as W, aa } from "../audio/effects.js";
import { element as P } from "./dom.js";
import { stopSpeech, warmSpeech, speak } from "../audio/speech.js";

/** Owns timers, frame loops and teardown for a single experiment scene. */
export class SceneScope {
  alive = true;
  cleanups = [];

  add(cleanup) {
    this.cleanups.push(cleanup);
  }

  wait(milliseconds) {
    return new Promise(resolve => {
      const timer = setTimeout(() => { if (this.alive) resolve(); }, milliseconds);
      this.add(() => clearTimeout(timer));
    });
  }

  loop(draw) {
    let frameId = 0;
    let previousTime = performance.now();
    const frame = now => {
      if (!this.alive) return;
      const deltaSeconds = Math.min(0.05, (now - previousTime) / 1000);
      previousTime = now;
      draw(now / 1000, deltaSeconds);
      if (this.alive) frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);
    this.add(() => cancelAnimationFrame(frameId));
  }

  tween(duration, update) {
    return new Promise(resolve => {
      const started = performance.now();
      let frameId = 0;
      const frame = now => {
        if (!this.alive) return;
        const progress = Math.min(1, (now - started) / duration);
        update(progress);
        if (!this.alive) return;
        if (progress < 1) frameId = requestAnimationFrame(frame);
        else resolve();
      };
      frameId = requestAnimationFrame(frame);
      this.add(() => cancelAnimationFrame(frameId));
    });
  }

  dispose() {
    if (!this.alive) return;
    this.alive = false;
    for (const cleanup of this.cleanups) cleanup();
    this.cleanups = [];
  }
}

var nc = `__other__`;

var rc = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M22 52 Q8 52 9 39 Q10 27 23 28 Q26 14 41 15 Q55 12 60 26 Q73 27 72 41 Q71 53 58 52 Z" fill="#fff" stroke="#c9b8ff" stroke-width="3"/>
  <circle cx="22" cy="62" r="5" fill="#fff" stroke="#c9b8ff" stroke-width="3"/>
  <circle cx="12" cy="72" r="3" fill="#fff" stroke="#c9b8ff" stroke-width="2.5"/>
  <path d="M34 30 q0-7 7-7 q7 0 7 6 q0 5-6 7 v4" stroke="#8f6ff0" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <circle cx="42" cy="46" r="2.8" fill="#8f6ff0"/>
</svg>`;

export class LessonPlayer {
  ep;
  onExit;
  root;
  stage;
  actions;
  owl = new OwlNarrator();
  scope = new SceneScope();
  progress;
  slots;
  text;
  constructor(e, t, n) {
    ((this.ep = t),
      (this.onExit = n),
      (this.text = _i(t.id)),
      (this.progress = { tried: [], done: ia(t.id).done }));
    let r = P(
      `button`,
      { class: `icon-btn`, "aria-label": H(`sound`) },
      da() ? `🔇` : `🔊`,
    );
    r.addEventListener(`click`, () => {
      (fa(!da()),
        da() ? stopSpeech() : (W.tap(), warmSpeech()),
        (r.textContent = da() ? `🔇` : `🔊`));
    });
    let i = P(
      `button`,
      {
        class: `icon-btn`,
        "aria-label": H(`goHome`),
        onClick: () => this.onExit(),
      },
      `🏠`,
    );
    this.slots = P(`div`, { class: `slots`, "aria-label": H(`clues`) });
    let a = P(`div`, { class: `hud` }, i, this.slots, r);
    ((this.stage = P(`div`, { class: `stage` })),
      (this.actions = P(`div`, { class: `actions` })));
    let o = P(`div`, { class: `dock` }, this.owl.el, this.actions);
    ((this.root = P(`div`, { class: `player` }, a, this.stage, o)),
      e.append(this.root),
      this.renderSlots(),
      this.intro());
  }
  destroy() {
    (this.scope.dispose(), this.owl.destroy(), this.root.remove());
  }
  scene() {
    (this.scope.dispose(),
      (this.scope = new SceneScope()),
      (this.stage.innerHTML = ``),
      (this.stage.className = `stage`),
      (this.actions.innerHTML = ``));
    let e = this.scope;
    matchMedia(`(prefers-reduced-motion: reduce)`).matches ||
      this.stage.animate(
        [
          { clipPath: `circle(0% at 50% 55%)` },
          { clipPath: `circle(130% at 50% 55%)` },
        ],
        { duration: 620, easing: `cubic-bezier(.5,0,.3,1)` },
      );
    let t = (t) =>
      new Promise((n) => {
        this.actions.innerHTML = ``;
        let r = [];
        for (let i of t) {
          let t = P(
            `button`,
            { class: `btn ${i.kind === `secondary` ? `btn-2` : ``}` },
            i.label,
          );
          (r.push({ text: i.label, el: t }),
            t.addEventListener(`click`, () => {
              e.alive &&
                (stopSpeech(), W.tap(), (this.actions.innerHTML = ``), n(i.value));
            }),
            this.actions.append(t));
        }
        t.length > 1 && speak(r, { queue: !0 });
      });
    return {
      stage: this.stage,
      owl: this.owl,
      scope: e,
      choose: t,
      next: async (e = H(`next`)) => {
        await t([{ label: e, value: `ok` }]);
      },
    };
  }
  guess(e) {
    return this.ep.guesses.find((t) => t.id === e);
  }
  renderSlots() {
    this.slots.innerHTML = ``;
    for (let e of this.ep.guesses)
      this.slots.append(
        P(
          `span`,
          {
            class: `slot ${this.progress.tried.includes(e.id) ? `got` : ``}`,
            "data-id": e.id,
          },
          `🔑`,
        ),
      );
  }
  flyKey(e, t) {
    let n = this.slots.querySelector(`[data-id="${t}"]`);
    if (!n) return;
    let r = e.getBoundingClientRect(),
      i = n.getBoundingClientRect(),
      a = r.left + r.width / 2,
      o = r.top + r.height / 2,
      s = P(
        `div`,
        { class: `fly-key`, style: { left: `${a}px`, top: `${o}px` } },
        `🔑`,
      );
    (document.body.append(s),
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          s.style.transform = `translate(${i.left + i.width / 2 - a}px, ${i.top + i.height / 2 - o}px) scale(0.55)`;
        }),
      ),
      setTimeout(() => {
        (s.remove(), n.classList.add(`got`, `pop`), W.clue());
      }, 850));
  }
  persist() {
    aa(this.ep.id, this.progress);
  }
  async intro() {
    let e = this.scene();
    (this.ep.cover(e, `intro`),
      e.stage.append(
        P(
          `div`,
          { class: `title-card` },
          P(`h1`, { class: `title-q` }, this.text.question),
          this.text.hint
            ? P(`div`, { class: `title-hint` }, this.text.hint)
            : null,
        ),
      ),
      await this.owl.talk(this.text.intro),
      await e.next(H(`start`)),
      this.board());
  }
  async board() {
    let e = this.scene();
    (this.ep.cover(e, `backdrop`), e.stage.classList.add(`dim`));
    let t = P(`div`, { class: `board` }),
      n = new Promise((e) => {
        let n = (n, r, i, a, o) => {
          let s = P(
            `button`,
            { class: `gcard ${a}` },
            P(`span`, { class: `gcard-icon`, html: r }),
            P(`span`, { class: `gcard-text` }, i),
            o ? P(`span`, { class: `gcard-stamp` }, o) : null,
          );
          (s.addEventListener(`click`, () => {
            (stopSpeech(), W.tap(), e(n));
          }),
            t.append(s));
        };
        for (let e of this.ep.guesses) {
          let t = this.progress.tried.includes(e.id);
          n(
            e.id,
            e.icon,
            this.text.guesses[e.id].text,
            t ? (e.correct ? `right` : `broken`) : ``,
            t ? (e.correct ? H(`stampRight`) : H(`stampBroken`)) : void 0,
          );
        }
        n(nc, rc, H(`otherGuess`), `other`);
      });
    (e.stage.append(t),
      this.owl.say(
        this.progress.tried.length ? H(`pickAgain`) : this.text.guessPrompt,
      ),
      speak(
        [...t.querySelectorAll(`.gcard`)].map((e) => ({
          text: e.querySelector(`.gcard-text`).textContent,
          el: e,
        })),
        { queue: !0 },
      ));
    let r = await n;
    r === nc
      ? (t.remove(),
        await this.owl.talk(H(`otherTalk`)),
        await e.next(H(`otherBack`)),
        this.board())
      : this.play(this.guess(r));
  }
  async play(e) {
    let t = this.scene();
    (this.owl.say(``), await e.play(t), this.result(e));
  }
  async result(e) {
    let t = this.scene();
    (this.ep.cover(t, `backdrop`), t.stage.classList.add(`dim`));
    let { text: n, clue: r } = this.text.guesses[e.id],
      i = !this.progress.tried.includes(e.id);
    (i && this.progress.tried.push(e.id), this.persist());
    let a = P(`span`, { class: `clue-key` }, `🔑`);
    (t.stage.append(
      P(
        `div`,
        { class: `result` },
        P(
          `div`,
          { class: `stamp ${e.correct ? `ok` : `no`}` },
          e.correct ? H(`resultRight`) : H(`resultBroken`),
        ),
        P(
          `div`,
          { class: `guess-line` },
          P(`span`, { class: `gl-icon`, html: e.icon }),
          P(`span`, { class: e.correct ? `` : `crossed` }, n),
        ),
        P(
          `div`,
          { class: `clue-card` },
          P(`div`, { class: `clue-head` }, a, ` ${H(`gotClue`)}`),
          P(`div`, { class: `clue-text` }, r),
        ),
      ),
    ),
      e.correct ? (W.win(), ac(t.stage)) : W.boing(),
      i && t.scope.wait(1300).then(() => this.flyKey(a, e.id)),
      e.correct
        ? this.ep.guesses.some(
            (e) => !e.correct && !this.progress.tried.includes(e.id),
          )
          ? (await this.owl.talk([
              H(`rightTalk`),
              H(`clueIs`, { clue: r }),
              H(`untried`),
            ]),
            (await t.choose([
              { label: H(`tryRest`), value: `more`, kind: `secondary` },
              { label: H(`solve`), value: `end` },
            ])) === `more`
              ? this.board()
              : this.finale())
          : (await this.owl.talk([
              H(`rightTalk`),
              H(`clueIs`, { clue: r }),
              H(`allKeys`),
            ]),
            await t.next(H(`solve`)),
            this.finale())
        : (await this.owl.talk([...H(`brokenTalk`), H(`clueIs`, { clue: r })]),
          await t.next(H(`tryAnother`)),
          this.board()));
  }
  async finale() {
    let e = this.scene();
    (this.ep.cover(e, `backdrop`),
      e.stage.classList.add(`dim`),
      (this.progress.done = !0),
      this.persist());
    let t = P(`div`, { class: `finale` });
    e.stage.append(t);
    let n = (e) => {
        (t.append(e),
          setTimeout(
            () => e.scrollIntoView({ behavior: `smooth`, block: `end` }),
            80,
          ));
      },
      r = async (e) => {
        (await this.owl.say(e), await this.owl.waitTap());
      };
    await r(H(`finaleStart`));
    let i = P(`ul`, { class: `clue-list` });
    n(i);
    for (let e of this.ep.guesses.filter((e) =>
      this.progress.tried.includes(e.id),
    )) {
      let { clue: t } = this.text.guesses[e.id];
      (i.append(P(`li`, {}, P(`span`, {}, `🔑`), t)), W.clue(), await r(t));
    }
    (n(
      P(
        `div`,
        { class: `answer` },
        P(`div`, { class: `answer-head` }, H(`answerIs`)),
        P(`p`, {}, this.text.summary),
      ),
    ),
      W.sparkle());
    for (let e of this.text.conclusion) await r(e);
    (n(
      P(
        `div`,
        { class: `badge-row` },
        P(
          `div`,
          { class: `badge` },
          P(`div`, { class: `badge-rays` }),
          P(`div`, { class: `badge-icon` }, this.ep.badge),
        ),
        P(
          `div`,
          {},
          P(`small`, {}, H(`gotBadge`)),
          P(`b`, {}, this.text.badge),
        ),
      ),
    ),
      W.win(),
      ac(e.stage),
      await r(H(`likeScientist`)),
      n(
        P(
          `div`,
          { class: `think` },
          P(`b`, {}, H(`newQuestion`)),
          P(`span`, {}, this.text.think),
        ),
      ),
      await this.owl.say(H(`lastQuestion`)));
    let a = e.choose([
      { label: H(`again`), value: `again`, kind: `secondary` },
      { label: H(`home`), value: `home` },
    ]);
    (setTimeout(
      () => t.scrollTo({ top: t.scrollHeight, behavior: `smooth` }),
      120,
    ),
      (await a) === `home`
        ? this.onExit()
        : ((this.progress = { tried: [], done: !0 }),
          this.renderSlots(),
          this.intro()));
  }
};

function ac(e) {
  let t = [`#ffd23f`, `#ff6b9a`, `#4cc9f0`, `#3ddc84`, `#b69cff`],
    n = P(`div`, { class: `confetti` });
  for (let e = 0; e < 60; e++)
    n.append(
      P(`i`, {
        style: {
          left: `${Math.random() * 100}%`,
          background: t[e % t.length],
          animationDelay: `${Math.random() * 0.6}s`,
          animationDuration: `${1.8 + Math.random() * 1.4}s`,
        },
      }),
    );
  (e.append(n), setTimeout(() => n.remove(), 3800));
}

async function G(e, t, n) {
  await e.owl.talk(t);
  let r = await e.choose(n),
    i = n.find((e) => e.value === r).label;
  return (
    e.stage.append(
      P(
        `div`,
        { class: `predict-tag` },
        P(`small`, {}, H(`myPrediction`)),
        P(`b`, {}, i),
      ),
    ),
    W.tap(),
    r
  );
}

function K(e, t) {
  return e === t ? (W.sparkle(), H(`sameAsGuess`)) : H(`notAsGuess`);
}

async function q(e, t, n, r) {
  for (;;) {
    let i = await e.choose(t);
    if (i === n) return i;
    await e.owl.say(r);
  }
}

export {
  G as predict,
  q as chooseUntilCorrect,
  K as predictionFeedback,
};
