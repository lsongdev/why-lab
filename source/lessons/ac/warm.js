// Reorganized from the original local reference build; see source/README.md.
import { hc, ul, ml, hl } from "./shared.js";
import {
  predict as G,
  chooseUntilCorrect as q,
  predictionFeedback as K,
} from "../../engine/scene.js";
import { warmAirText as I, uiText as H } from "../../locales/index.js";
import { soundEffects as W } from "../../audio/effects.js";
import { element as P } from "../../engine/dom.js";

var gl = 5;

var _l = 1;

var eu = {
  id: `why-ac-blows-warm`,
  date: `2026-12-22`,
  emoji: `❄️`,
  thumb: hc,
  cover({ stage: e, scope: t }, n) {
    let r = n === `intro`,
      i = ul(e, t, r ? { power: !1, room: 12 } : {});
    (ml(i, t, r), r && i.focus(`in`));
  },
  guesses: [
    {
      id: `fire`,
      icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <rect x="5" y="16" width="70" height="36" rx="11" fill="#fbfaff"/>
  <rect x="18" y="22" width="44" height="24" rx="6" fill="#272a58"/>
  <path d="M40 24 C47 30 50 35 47 41 C45 45 35 45 33 41 C31 36 35 32 36 28 C38 31 39 32 40 33 C41 29 40 27 40 24Z" fill="#ff8a3d"/>
  <path d="M40 33 C43 36 44 39 42 42 C40 44 38 43 37 41 C37 38 39 36 40 33Z" fill="#ffd23f"/>
  <path d="M9 48 H71 Q69 52 64 52 H16 Q11 52 9 48Z" fill="#e6e2f5"/>
  <g stroke="#ffb36b" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M28 58 q-4 5 0 10"/><path d="M40 58 q-4 5 0 10"/><path d="M52 58 q-4 5 0 10"/></g>
</svg>`,
      correct: !1,
      async play(e) {
        let { stage: t, owl: n, scope: r } = e,
          i = ul(t, r),
          a = await G(e, I(`fire.predict`), [
            { label: I(`fire.will.yes`), value: `yes` },
            { label: I(`fire.will.no`), value: `no` },
          ]);
        (i.focus(`in`),
          i.svg.classList.add(`ac-screwing`),
          n.say(I(`fire.go`)));
        let o = [...i.svg.querySelectorAll(`.ac-screw`)];
        (await new Promise((e) => {
          let t = i.q(`#ac-iu-hit`),
            n = (t) => {
              let [n, r] = i.toVB(t),
                a = o.filter((e) => !e.classList.contains(`gone`));
              if (!a.length) return;
              let s = (e) =>
                Math.hypot(Number(e.dataset.x) - n, Number(e.dataset.y) - r);
              (a.sort((e, t) => s(e) - s(t))[0].classList.add(`gone`),
                W.pop(),
                a.length === 1 && e());
            };
          (t.addEventListener(`pointerdown`, n),
            r.add(() => t.removeEventListener(`pointerdown`, n)));
        }),
          await r.wait(650),
          i.svg.classList.add(`ac-open`),
          W.whoosh(),
          await r.wait(1300),
          await n.say(I(`fire.look`)),
          await q(
            e,
            [
              { label: I(`fire.see.yes`), value: `yes` },
              { label: I(`fire.see.no`), value: `no` },
            ],
            `no`,
            I(`fire.retry`),
          ),
          await n.talk([K(a, `no`), ...I(`fire.after`)]),
          await n.waitTap(),
          n.say(``),
          await i.focus(`all`),
          await i.trace(),
          i.label(`ou`, I(`outdoorUnit`)),
          await n.talk(I(`fire.outside`)),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `wire`,
      icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <rect x="22" y="40" width="14" height="30" rx="7" fill="#e0517f" transform="rotate(-12 29 40)"/>
  <circle cx="28" cy="32" r="18" fill="#ff6b9a"/>
  <rect x="28" y="20" width="32" height="24" rx="6" fill="#ff6b9a"/>
  <circle cx="26" cy="32" r="8" fill="#ffd0de"/>
  <path d="M22 32 h8 M26 28 v8" stroke="#ff9cbb" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="54" y="22" width="9" height="20" rx="3" fill="#272a58"/>
  <path d="M58.5 24 l-3 2.5 6 3 -6 3 6 3 -3 2.5" stroke="#ffb627" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
  <g stroke="#ffb36b" stroke-width="3" fill="none" stroke-linecap="round"><path d="M68 24 q4 3 0 6 q-4 3 0 6"/><path d="M74 26 q3 3 0 6 q-3 3 0 6"/></g>
</svg>`,
      correct: !1,
      async play(e) {
        let { stage: t, owl: n, scope: r } = e,
          i = ul(t, r);
        i.label(`ou`, I(`outdoorUnit`));
        let a = await G(e, I(`wire.predict`), [
          { label: I(`wire.choices.yes`), value: `yes` },
          { label: I(`wire.choices.no`), value: `no` },
        ]);
        i.roomRate = 2.4;
        let o = null,
          s = i.q(`#ac-switch`),
          c = () => {
            if (
              (i.setOutdoor(!i.outdoor), W.beep(), o && o.want === i.outdoor)
            ) {
              let e = o.res;
              ((o = null), e());
            }
          };
        (s.addEventListener(`pointerdown`, c),
          r.add(() => s.removeEventListener(`pointerdown`, c)));
        let l = (e) =>
          i.outdoor === e
            ? Promise.resolve()
            : new Promise((t) => (o = { want: e, res: t }));
        (i.hint(`switch`),
          i.focus(`out`),
          n.say(I(`wire.off`)),
          await l(!1),
          i.hint(null),
          await r.wait(500),
          i.focus(`in`),
          await n.say(I(`wire.watch`)),
          await r.wait(4500),
          i.hint(`switch`),
          i.focus(`out`),
          n.say(I(`wire.on`)),
          await l(!0),
          i.hint(null),
          await r.wait(500),
          i.focus(`in`),
          await r.wait(3300),
          await n.say(I(`wire.look`)),
          await q(
            e,
            [
              { label: I(`wire.choices.yes`), value: `yes` },
              { label: I(`wire.choices.no`), value: `no` },
            ],
            `no`,
            I(`wire.retry`),
          ),
          i.outdoor || c(),
          i.focus(`all`),
          await n.talk([K(a, `no`), ...I(`wire.after`)]),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `move`,
      icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M6 44 L24 28 L42 44 V68 H6Z" fill="#ffd23f"/>
  <path d="M2 46 L24 26 L46 46" stroke="#ff6b9a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="17" y="50" width="13" height="18" rx="3" fill="#c99700"/>
  <g stroke="#8fd8ff" stroke-width="3.5" stroke-linecap="round" transform="translate(62 22)">
    <path d="M0 -12 V12 M-10.4 -6 L10.4 6 M-10.4 6 L10.4 -6"/>
  </g>
  <path d="M60 40 Q60 58 44 58" stroke="#ffb36b" stroke-width="3" fill="none" stroke-dasharray="4 5" stroke-linecap="round"/>
  <path d="M48 52 L42 58 L48 64" stroke="#ffb36b" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="60" cy="44" r="5" fill="#ff8a3d"/><circle cx="60" cy="44" r="9" fill="#ff8a3d" opacity=".3"/>
</svg>`,
      correct: !0,
      async play(e) {
        let { stage: t, owl: n, scope: r } = e,
          i = ul(t, r);
        i.label(`ou`, I(`outdoorUnit`));
        let a = await G(e, I(`move.predict`), [
          { label: I(`move.will.colder`), value: `colder` },
          { label: I(`move.will.warmer`), value: `warmer` },
        ]);
        (i.label(`ou`, null),
          i.focus(`out`),
          i.hint(`drag`),
          n.say(I(`move.go`)),
          await i.dragThermo(),
          i.hint(null),
          await i.measure(gl, _l),
          await n.say(I(`move.look`, { n: gl })),
          await q(
            e,
            [
              { label: I(`move.see.colder`), value: `colder` },
              { label: I(`move.see.warmer`), value: `warmer` },
            ],
            `colder`,
            I(`move.retry`, { n: gl }),
          ),
          await n.talk([K(a, `colder`), ...I(`move.after`)]),
          await n.waitTap(),
          await i.focus(`all`),
          i.setCut(!0),
          (i.flow = 60),
          W.sparkle(),
          await n.talk(I(`move.pipes`)),
          await n.waitTap(),
          i.label(`comp`, I(`move.compressor`)),
          i.hint(`comp`),
          n.say(I(`move.squeeze`)));
        let o = P(`div`, { class: `ac-counter` }, I(`move.left`, { n: 8 }));
        (t.append(o),
          await hl(i.q(`#ac-ou-hit`), 8, r, (e) => {
            (i.squeeze(),
              (o.textContent = e ? I(`move.left`, { n: e }) : I(`move.done`)));
          }),
          i.hint(null),
          await r.wait(900),
          o.remove(),
          i.label(`comp`, null),
          await n.talk(I(`move.end`)),
          await e.next(H(`foundIt`)));
      },
    },
  ],
  badge: `🌡️`,
};

export { eu as warmAirLesson };
