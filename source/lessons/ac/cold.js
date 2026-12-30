// Reorganized from the original local reference build; see source/README.md.
import { owlSvg as ds } from "../../components/layout.js";
import { il, rl, al, dl, fl, ul, ml } from "./shared.js";
import { soundEffects as W } from "../../audio/effects.js";
import { element as P, easeInOut as en, clamp as F } from "../../engine/dom.js";
import { coldAirText as L, uiText as H } from "../../locales/index.js";
import {
  predict as G,
  chooseUntilCorrect as q,
  predictionFeedback as K,
} from "../../engine/scene.js";

var tu = `<svg viewBox="0 0 230 110" aria-hidden="true">
  <defs>
    <linearGradient id="gog-lens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe66b"/><stop offset=".42" stop-color="#ff7a3d"/><stop offset=".75" stop-color="#d63384"/><stop offset="1" stop-color="#5b2fc2"/></linearGradient>
    <linearGradient id="gog-frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d0ff"/></linearGradient>
    <clipPath id="gog-l"><circle cx="70" cy="55" r="36"/></clipPath><clipPath id="gog-r"><circle cx="161" cy="55" r="36"/></clipPath>
  </defs>
  <rect x="2" y="42" width="34" height="26" rx="10" fill="#6a4fd0"/><rect x="195" y="42" width="34" height="26" rx="10" fill="#6a4fd0"/>
  <rect x="96" y="42" width="40" height="22" rx="10" fill="url(#gog-frame)"/>
  <circle cx="70" cy="58" r="48" fill="#a899e6"/><circle cx="161" cy="58" r="48" fill="#a899e6"/>
  <circle cx="70" cy="55" r="48" fill="url(#gog-frame)"/><circle cx="161" cy="55" r="48" fill="url(#gog-frame)"/>
  <circle cx="70" cy="55" r="38" fill="#3b1f86"/><circle cx="161" cy="55" r="38" fill="#3b1f86"/>
  <circle cx="70" cy="55" r="35" fill="url(#gog-lens)"/><circle cx="161" cy="55" r="35" fill="url(#gog-lens)"/>
  <g clip-path="url(#gog-l)"><path class="glint" d="M62 10 h16 l-30 90 h-16 Z" fill="#fff" opacity="0"/></g>
  <g clip-path="url(#gog-r)"><path class="glint" d="M153 10 h16 l-30 90 h-16 Z" fill="#fff" opacity="0"/></g>
  <path d="M46 44 Q52 31 66 28" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M137 44 Q143 31 157 28" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>
</svg>`;

var nu = `
  <ellipse cx="0" cy="0" rx="52" ry="5" fill="#1a1040" opacity=".25"/>
  <g transform="translate(42 0)">
    <rect x="-3" y="-34" width="6" height="32" rx="3" fill="#ff8fb1"/><rect x="-14" y="-6" width="28" height="6" rx="3" fill="#ff6b9a"/>
    <circle cy="-50" r="26" fill="#fff" stroke="#ff8fb1" stroke-width="4"/>
    <g transform="translate(0 -50)"><g class="acc-fan"><ellipse cx="0" cy="-10" rx="6" ry="11" fill="#ff8fb1"/><ellipse cx="0" cy="-10" rx="6" ry="11" fill="#ff8fb1" transform="rotate(120)"/><ellipse cx="0" cy="-10" rx="6" ry="11" fill="#ff8fb1" transform="rotate(240)"/></g><circle r="5" fill="#ff6b9a"/></g>
  </g>
  <g transform="translate(-14 -4)">
    <g id="acc-water"><ellipse cx="0" cy="-3" rx="36" ry="7" fill="#7fd4ff"/><ellipse cx="-8" cy="-5" rx="14" ry="2.4" fill="#fff" opacity=".7"/></g>
    <g id="acc-cube">
      <rect x="-28" y="-58" width="56" height="56" rx="13" fill="#bdeaff" stroke="#fff" stroke-width="4"/>
      <path d="M-18 -46 Q-18 -50 -12 -50 H4" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="-9" cy="-28" r="3.6" fill="#1f4d7a"/><circle cx="11" cy="-28" r="3.6" fill="#1f4d7a"/>
      <circle cx="-10" cy="-29.4" r="1.2" fill="#fff"/><circle cx="10" cy="-29.4" r="1.2" fill="#fff"/>
      <path d="M-3 -22 q4 5 8 0" stroke="#1f4d7a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="-17" cy="-21" rx="4" ry="2.6" fill="#ff8fb1" opacity=".7"/><ellipse cx="19" cy="-21" rx="4" ry="2.6" fill="#ff8fb1" opacity=".7"/>
    </g>
  </g>`;

var ru = (e) => `
  <ellipse cx="0" cy="0" rx="26" ry="5" fill="#1a1040" opacity=".22"/>
  <g class="ac-bottle-i">
    <path d="M-20 -8 Q-20 -40 -7 -46 H7 Q20 -40 20 -8 Q20 0 12 0 H-12 Q-20 0 -20 -8Z" fill="#fff"/>
    <path d="M-16 -26 Q-8 -30 0 -26 T16 -26 V-8 Q16 -4 11 -4 H-11 Q-16 -4 -16 -8Z" fill="#ff8fc7"/>
    <circle cx="-6" cy="-17" r="2.4" fill="#5b1f4a"/><circle cx="6" cy="-17" r="2.4" fill="#5b1f4a"/><path d="M-2.5 -13 q2.5 3 5 0" stroke="#5b1f4a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="-6" y="-54" width="12" height="10" fill="#8f6ff0"/>
    <path d="M-22 -68 H8 Q18 -68 18 -58 V-52 H-6 Q-8 -58 -22 -58 Z" fill="#8f6ff0"/><rect x="-27" y="-67" width="7" height="8" rx="2" fill="#ffd23f"/>
    <path d="M-8 -53 Q-10 -46 -15 -42" stroke="#6a4fd0" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>
  <circle id="${e}" class="ac-ring" cx="0" cy="-34" r="46"/>
  <rect class="ac-hit" x="-56" y="-88" width="112" height="100"/>`;

var iu = (e, t, n) =>
  `<rect x="-46" y="-33" width="92" height="66" rx="18"/><text y="-11">${e}</text><text id="${t}" class="big" y="20">${n}</text>`;

var au = ds
  .replace(
    `<svg viewBox="0 0 120 132" aria-hidden="true">`,
    `<svg x="54" y="92" width="62" height="68" viewBox="0 0 120 132">`,
  )
  .replaceAll(`owl-eye-`, `acc-th-eye-`);

var ou = (
  e,
  t,
  n,
  r = ``,
) => `<g transform="translate(${e} ${t}) scale(${n})"><g class="${r}">
  <circle r="19" fill="#ff8a3d" opacity=".3"/>
  <path d="M1 -18 C3 -13 11 -9 11 1 C11 8 6 11 0 11 C-6 11 -11 8 -11 1 C-11 -6 -4 -9 1 -18Z" fill="#ff9a35"/><path d="M0 -8 C6 -5 7 0 6 4 C4 9 -5 9 -7 3 C-7 -2 -3 -4 0 -8Z" fill="#ffc94f"/>
  <circle cx="-4" cy="0" r="2" fill="#4a1d10"/><circle cx="4" cy="0" r="2" fill="#4a1d10"/><path d="M-2 4 q2 3 4 0" stroke="#4a1d10" stroke-width="1.6" fill="none" stroke-linecap="round"/></g></g>`;

var su = `
<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="acc-th-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#ffe3a1"/></linearGradient>
    <linearGradient id="acc-th-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7fae"/><stop offset="1" stop-color="#6cc5d8"/></linearGradient>
  </defs>
  <rect x="200" width="120" height="180" fill="url(#acc-th-sky)"/>
  <circle cx="284" cy="34" r="26" fill="#fff" opacity=".35"/><circle cx="284" cy="34" r="17" fill="#ff7a3d"/>
  <path d="M200 146 Q240 136 270 144 T320 140 V180 H200Z" fill="#8fce5c"/>
  <rect x="232" y="112" width="70" height="40" rx="6" fill="#eef0f8" stroke="#aeb4d0" stroke-width="1.5"/>
  <circle cx="254" cy="132" r="14" fill="#cfd4e8"/>
  <g class="ac-th-fan">${[0, 120, 240].map((e) => `<path d="M254 132 c3 -6 9 -8 13 -4 c-4 2 -9 3 -13 4Z" fill="#8a92b8" transform="rotate(${e} 254 132)"/>`).join(``)}</g>
  <circle cx="254" cy="132" r="13" fill="none" stroke="#9ba2c5" stroke-width="1.5"/>
  <rect x="276" y="118" width="20" height="28" rx="3" fill="#e3e6f2"/>
  ${ou(240, 88, 1.05, `acc-th-heat`)}${ou(274, 82, 0.85, `acc-th-heat acc-th-heat-2`)}
  <rect width="204" height="180" fill="url(#acc-th-wall)"/>
  <rect y="154" width="204" height="26" fill="#7b5442"/><rect y="150" width="204" height="5" fill="#2c4a78"/>
  <ellipse cx="86" cy="166" rx="66" ry="8" fill="#fff" opacity=".3"/>
  <rect x="200" width="10" height="180" fill="#f0dcc4"/>
  <path d="M168 42 H222 V120 H232 M168 50 H214 V140 H232" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
  <rect x="36" y="22" width="134" height="40" rx="11" fill="#fbfaff"/>
  <path d="M40 52 H166 Q164 62 156 62 H50 Q42 62 40 52Z" fill="#dfe8f7"/>
  <rect x="140" y="32" width="20" height="10" rx="3" fill="#2b2f5c"/><circle cx="146" cy="37" r="2.4" fill="#4cc9f0"/>
  <g fill="none" stroke="#e4f8ff" stroke-width="4" stroke-linecap="round">
    <path class="ac-th-wind" d="M58 70 q-8 10 0 20 q8 10 0 20"/><path class="ac-th-wind ac-th-wind-2" d="M130 70 q-8 10 0 20 q8 10 0 20"/><path class="ac-th-wind" d="M156 70 q-8 10 0 20 q8 10 0 20" style="animation-delay:-.6s"/>
  </g>
  ${au}
</svg>`;

var cu = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M4 44 L24 27 L44 44 V70 H4Z" fill="#8fdcff"/><path d="M1 46 L24 25 L47 46" stroke="#4c8df0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="16" y="52" width="14" height="18" rx="4" fill="#fff" opacity=".85"/>
  <path d="M36 58 Q50 62 55 48" stroke="#ffb36b" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>
  ${ou(61, 30, 1.15)}
</svg>`;

var [lu, uu] = il(`in`);

var [du, fu] = il(`out`);

var [pu, mu] = il(`comp`);

var hu = (lu + uu) / 2;

var gu = (du + fu) / 2 - rl;

var _u = { x0: 150, x1: 480, y: 268 };

function ed(e, t) {
  let { stage: n, scope: r } = e,
    i = [],
    a = 0,
    o = null,
    s = null,
    c = { x: 0, y: 0, t: 0 },
    l = !1,
    u = 0,
    d = -1 / 0,
    f = 1 / 0,
    p = 0,
    m = () => {},
    h = () => {},
    g = (e) => {
      let t = [
          [180, 400],
          [440, 330],
          [120, 320],
          [300, 450],
          [520, 440],
          [250, 320],
          [400, 500],
        ],
        [n, r] = t[e % t.length];
      (i.push({
        x: n,
        y: r,
        vx: (Math.random() - 0.5) * 120,
        vy: -160,
        size: 0,
        sizeV: 0,
        sq: 1,
        sqV: 0,
        st: `free`,
        age: 0,
        ph: Math.random() * 6.28,
        blink: 1 + Math.random() * 3,
        s: 0,
        x0: n,
        y0: r,
        squeezed: !1,
      }),
        W.note(e));
    },
    _ = () =>
      new Promise((i) => {
        let o = P(`button`, {
          class: `goggles`,
          "aria-label": L(`out.goggles`),
          html: tu,
        });
        (n.append(o),
          o.addEventListener(
            `pointerdown`,
            async () => {
              (o.classList.add(`on`), W.whoosh());
              let n = P(`div`, {
                class: `owl-goggles`,
                html: tu.replaceAll(`gog-`, `gog2-`),
              });
              (e.owl.el.querySelector(`.owl`).append(n),
                r.add(() => n.remove()),
                await r.wait(430),
                t.setCut(!0),
                r.tween(1300, (e) => (a = en(e))),
                await r.wait(500));
              for (let e = 0; e < 7; e++) (g(e), await r.wait(140));
              (o.remove(), await r.wait(500), i());
            },
            { once: !0 },
          ));
      }),
    v = (e) => {
      let [n, r] = t.toVB(e);
      return { x: n, y: r };
    },
    y = () =>
      t.toVB({ clientX: 1, clientY: 0 })[0] -
      t.toVB({ clientX: 0, clientY: 0 })[0],
    b = (e) => {
      if (((o = v(e)), !l || s)) return;
      let t = Math.max(70, 48 * y()),
        r = null,
        a = t;
      for (let e of i) {
        if (e.st !== `free` && e.st !== `out`) continue;
        let t = Math.hypot(e.x - o.x, e.y - o.y);
        t < a && ([r, a] = [e, t]);
      }
      if (r) {
        if ((e.preventDefault(), W.squeak(), (r.sqV += 7), r.st === `out`))
          r.vy -= 160;
        else {
          ((r.st = `held`),
            (s = r),
            (u = 0),
            (c = { ...o, t: performance.now() }));
          try {
            n.setPointerCapture(e.pointerId);
          } catch {}
        }
      }
    },
    x = (e) => (o = v(e)),
    S = () => {
      let e = s;
      if (((s = null), !e || e.st !== `held` || !o)) return;
      if (
        performance.now() - c.t < 320 &&
        Math.hypot(o.x - c.x, o.y - c.y) < 16
      ) {
        ((e.st = `fly`), (e.age = 0), (e.x0 = e.x), (e.y0 = e.y));
        return;
      }
      e.st = `free`;
      let t = Math.hypot(e.vx, e.vy),
        n = t > 1300 ? 1300 / t : 1;
      ((e.vx *= n), (e.vy *= n));
    };
  (n.addEventListener(`pointerdown`, b),
    n.addEventListener(`pointermove`, x),
    n.addEventListener(`pointerup`, S),
    n.addEventListener(`pointercancel`, S),
    (n.style.touchAction = `none`),
    r.add(() => {
      (n.removeEventListener(`pointerdown`, b),
        n.removeEventListener(`pointermove`, x),
        n.removeEventListener(`pointerup`, S),
        n.removeEventListener(`pointercancel`, S),
        (n.style.touchAction = ``));
    }));
  let C = (e) => {
      (s === e && (s = null),
        (e.st = `gulp`),
        (e.age = 0),
        (e.x0 = e.x),
        (e.y0 = e.y),
        W.gulp(),
        W.note(p++),
        h(p));
    },
    w = (e, t, n) => {
      let r = t === `x` ? e.vx : e.vy;
      (Math.abs(r) > 90 &&
        (e.sqV += (t === `x` ? -1 : 1) * Math.min(9, Math.abs(r) / 60)),
        Math.abs(r) > 260 && W.plop(),
        t === `x`
          ? (e.vx = Math.abs(r) * 0.7 * n)
          : (e.vy = Math.abs(r) * 0.7 * n));
    },
    T = (e, n, r) => {
      ((e.age += r),
        (e.blink -= r),
        e.blink < -0.14 && (e.blink = 1.5 + Math.random() * 3.5),
        (e.sqV += (1 - e.sq) * 190 * r - e.sqV * 9 * r),
        (e.sq = F(e.sq + e.sqV * r, 0.6, 1.5)));
      let a =
        e.st === `ride` || e.st === `gulp` ? 0.5 : e.st === `held` ? 1.18 : 1;
      if (
        ((e.sizeV += (a - e.size) * 170 * r - e.sizeV * 14 * r),
        (e.size = Math.max(0, e.size + e.sizeV * r)),
        e.st === `held` && o)
      ) {
        let t = e.x + (o.x - e.x) * Math.min(1, r * 18),
          n = e.y + (o.y - e.y) * Math.min(1, r * 18);
        ((e.vx = e.vx * 0.7 + ((t - e.x) / r) * 0.3),
          (e.vy = e.vy * 0.7 + ((n - e.y) / r) * 0.3),
          (e.x = Math.min(t, 545)),
          (e.y = Math.min(n, 590)),
          e.y < _u.y && e.x > _u.x0 && e.x < _u.x1 && C(e));
        return;
      }
      if (e.st === `fly`) {
        let t = F(e.age / 0.55, 0, 1);
        ((e.x = e.x0 + (F(e.x0, 220, 420) - e.x0) * t),
          (e.y = e.y0 + (236 - e.y0) * en(t) - Math.sin(t * Math.PI) * 14),
          t >= 1 && C(e));
        return;
      }
      if (e.st === `gulp`) {
        let t = F(e.age / 0.4, 0, 1),
          n = al(hu).p;
        ((e.x = e.x0 + (n[0] - e.x0) * en(t) + Math.sin(t * 9) * 12 * (1 - t)),
          (e.y = e.y0 + (n[1] - e.y0) * en(t)),
          t >= 1 && ((e.st = `ride`), (e.s = hu)));
        return;
      }
      if (e.st === `ride`) {
        let n = e.s < mu && e.s > pu;
        (n && !e.squeezed && ((e.squeezed = !0), (e.sqV += 9), t.squeeze()),
          (e.s -= (n ? 170 : 760) * r));
        let [a, o] = al(e.s).p;
        ((e.vx = (a - e.x) / Math.max(r, 0.001)),
          (e.vy = (o - e.y) / Math.max(r, 0.001)),
          (e.x = a),
          (e.y = o),
          e.s <= gu &&
            ((e.st = `out`),
            (e.age = 0),
            (e.x = 745),
            (e.y = 470),
            (e.vx = -60 + Math.random() * 300),
            (e.vy = -420 - Math.random() * 120),
            (e.sizeV = 9),
            W.pop(),
            m(i.filter((e) => e.st === `out`).length)));
        return;
      }
      let s = e.st === `free`;
      (!s && e.y > 370 && (e.vy -= 700 * r),
        (e.vx += Math.sin(n * 0.9 + e.ph * 3) * 90 * r),
        (e.vy += Math.cos(n * 1.1 + e.ph * 2) * 90 * r));
      let c = Math.exp(-r * (Math.hypot(e.vx, e.vy) > 150 ? 1.1 : 0.5));
      ((e.vx *= c), (e.vy *= c));
      for (let t of i) {
        if (t === e || t.st !== e.st) continue;
        let n = e.x - t.x,
          i = e.y - t.y,
          a = Math.hypot(n, i) || 1;
        a < 66 &&
          ((e.vx += (n / a) * (66 - a) * 9 * r),
          (e.vy += (i / a) * (66 - a) * 9 * r));
      }
      ((e.x += e.vx * r), (e.y += e.vy * r));
      let l = s ? [60, 530] : [640, 960],
        [u, p] = [Math.max(l[0], d), Math.min(l[1], f)],
        [h, g] = s ? [_u.y + 16, 560] : [110, 370];
      if (s && e.y < h && e.vy < -150 && e.x > _u.x0 && e.x < _u.x1)
        return C(e);
      (e.x < u && e.vx < 0 && ((e.x = u), w(e, `x`, 1)),
        e.x > p && e.vx > 0 && ((e.x = p), w(e, `x`, -1)),
        e.y < h && e.vy < 0 && ((e.y = h), w(e, `y`, 1)),
        s && e.y > g && e.vy > 0 && ((e.y = g), w(e, `y`, -1)));
    };
  return (
    (t.under = (e) => {
      if (a <= 0) return;
      let t = a * 2600;
      ((e.fillStyle = `rgba(18,10,62,.7)`),
        e.beginPath(),
        e.arc(500, 420, t, 0, Math.PI * 2),
        e.fill(),
        a < 1 &&
          ((e.lineWidth = 26),
          (e.strokeStyle = `rgba(255,190,90,${0.8 * (1 - a)})`),
          e.stroke()));
    }),
    (t.draw = (e, r, c) => {
      let m = n.getBoundingClientRect();
      ((d = t.toVB({ clientX: m.left, clientY: 0 })[0] + 44),
        (f = t.toVB({ clientX: m.right, clientY: 0 })[0] - 44),
        d > 400 && (d = -1 / 0),
        f < 760 && f > 700 && (f = 760));
      for (let e of i) T(e, r, c);
      if (a <= 0) return;
      ((e.globalAlpha = Math.min(1, a * 2)),
        s &&
          l &&
          ((e.strokeStyle = `rgba(140,226,255,${0.45 + Math.sin(r * 7) * 0.25})`),
          (e.lineWidth = 7),
          e.beginPath(),
          e.roundRect(148, 138, 334, 116, 28),
          e.stroke()));
      let h = y() > 1.7 ? 1.45 : 1;
      for (let t of i) td(e, t, r, 27 * h, o);
      if (l && !s && !p) {
        u += c;
        let t = i.find((e) => e.st === `free`);
        if (u > 2 && t) {
          let n = ((u - 2) % 2.2) / 2.2,
            r = en(F(n * 1.5, 0, 1));
          ((e.globalAlpha = Math.sin(Math.min(1, n * 1.15) * Math.PI) ** 0.5),
            (e.font = `44px sans-serif`),
            (e.textAlign = `center`),
            e.fillText(`👆`, t.x + (315 - t.x) * r, t.y + 40 + (262 - t.y) * r),
            (e.globalAlpha = 1));
        }
      }
      e.globalAlpha = 1;
    }),
    {
      goggles: _,
      play: (e) =>
        new Promise((t) => {
          ((l = !0),
            (h = e.taken),
            (m = (n) => {
              (e.out(n), n >= 7 && t());
            }));
        }),
      async off() {
        (await r.tween(900, (e) => (a = 1 - en(e))),
          t.setCut(!1),
          e.owl.el.querySelector(`.owl-goggles`)?.remove());
      },
    }
  );
}

function td(e, t, n, r, i) {
  let a = r * t.size;
  if (a < 0.5) return;
  (e.save(), e.translate(t.x, t.y));
  let o = e.createRadialGradient(0, 0, a * 0.5, 0, 0, a * 2.7);
  (o.addColorStop(0, `rgba(255,150,50,.55)`),
    o.addColorStop(1, `rgba(255,110,40,0)`),
    (e.fillStyle = o),
    e.beginPath(),
    e.arc(0, 0, a * 2.7, 0, Math.PI * 2),
    e.fill());
  let s = Math.hypot(t.vx, t.vy),
    c = 1 + Math.min(0.35, s / 2600),
    l = Math.atan2(t.vy, t.vx);
  (e.rotate(l), e.scale(c, 1 / c), e.rotate(-l), e.scale(t.sq, 1 / t.sq));
  let u = Math.sin(n * 5 + t.ph) * 0.1,
    d = Math.sin(n * 8 + t.ph * 2) * 0.12,
    f = e.createRadialGradient(-a * 0.25, -a * 0.35, a * 0.1, 0, 0, a * 1.25);
  (f.addColorStop(0, `#fff0a8`),
    f.addColorStop(0.45, `#ffb63d`),
    f.addColorStop(1, `#ff6a2b`),
    (e.fillStyle = f),
    e.beginPath(),
    e.moveTo(a * (0.12 + d), -a * (1.62 + u)),
    e.bezierCurveTo(a * 0.2, -a * 1.2, a * 1.02, -a * 0.8, a * 1.02, a * 0.1),
    e.bezierCurveTo(a * 1.02, a * 0.75, a * 0.55, a * 1.02, 0, a * 1.02),
    e.bezierCurveTo(
      -a * 0.55,
      a * 1.02,
      -a * 1.02,
      a * 0.75,
      -a * 1.02,
      a * 0.1,
    ),
    e.bezierCurveTo(
      -a * 1.02,
      -a * 0.55,
      -a * 0.35,
      -a * 0.8,
      a * (0.12 + d),
      -a * (1.62 + u),
    ),
    e.fill());
  let p = Math.sin(n * 0.7 + t.ph) * 0.6,
    m = Math.cos(n * 0.5 + t.ph) * 0.4;
  if (i) {
    let e = Math.hypot(i.x - t.x, i.y - t.y) || 1;
    e > 4 && ((p = (i.x - t.x) / e), (m = (i.y - t.y) / e));
  }
  let h = p * a * 0.12,
    g = m * a * 0.1,
    _ = t.blink < 0 ? 0.12 : t.st === `held` ? 1.15 : 1,
    v = t.st === `out`;
  for (let t of [-1, 1]) {
    let n = t * a * 0.36 + h,
      r = a * 0.02 + g;
    (v
      ? ((e.strokeStyle = `#4a1d10`),
        (e.lineWidth = a * 0.13),
        (e.lineCap = `round`),
        e.beginPath(),
        e.arc(n, r + a * 0.08, a * 0.17, Math.PI * 1.1, Math.PI * 1.9),
        e.stroke())
      : ((e.fillStyle = `#4a1d10`),
        e.beginPath(),
        e.ellipse(n, r, a * 0.17, a * 0.22 * _, 0, 0, Math.PI * 2),
        e.fill(),
        _ > 0.5 &&
          ((e.fillStyle = `#fff`),
          e.beginPath(),
          e.arc(n - a * 0.05, r - a * 0.08, a * 0.075, 0, Math.PI * 2),
          e.fill())),
      (e.fillStyle = `rgba(255,70,80,.5)`),
      e.beginPath(),
      e.ellipse(
        t * a * 0.64 + h * 0.6,
        a * 0.33 + g,
        a * 0.15,
        a * 0.095,
        0,
        0,
        Math.PI * 2,
      ),
      e.fill());
  }
  if (
    ((e.fillStyle = `#4a1d10`),
    e.beginPath(),
    t.st === `held` || t.st === `gulp` || t.st === `ride` || t.st === `fly`)
  )
    e.ellipse(h, a * 0.42 + g, a * 0.11, a * 0.15, 0, 0, Math.PI * 2);
  else {
    let t = v ? 0.24 : 0.15;
    e.arc(h, a * 0.3 + g, a * t, 0, Math.PI);
  }
  (e.fill(), e.restore());
}

function nd(e, t, n, r, i) {
  let a = document.createElementNS(`http://www.w3.org/2000/svg`, `g`);
  return (
    a.setAttribute(`class`, t),
    a.setAttribute(`transform`, `translate(${n} ${r})`),
    (a.innerHTML = i),
    e.svg.append(a),
    a
  );
}

function rd(e, t) {
  (e.q(`#ac-remote`).classList.add(`ac-hide`),
    e.q(`#ac-room-num`).closest(`g`).classList.add(`ac-hide`),
    nd(e, `acc-ice`, 470, 468, nu),
    nd(e, `ac-meter`, 104, 208, iu(L(`ice.acAir`), `acc-m-ac`, `14°`)),
    nd(e, `ac-meter`, 484, 346, iu(L(`ice.iceAir`), `acc-m-ice`, `18°`)));
  let n = e.q(`#ac-sky-sun`),
    r = e.q(`#ac-dusk`),
    i = e.q(`#acc-cube`),
    a = e.q(`#acc-water`),
    o = e.q(`#acc-m-ice`),
    s = e.q(`#ac-win-dusk`),
    c = 0,
    l = 0,
    u = () => {
      n.setAttribute(
        `transform`,
        `translate(${650 + 300 * c} ${330 - 225 * Math.sin(Math.PI * c) + 185 * c ** 5})`,
      );
      let e = F((c - 0.62) / 0.38, 0, 1);
      (r.setAttribute(`opacity`, String(e)),
        s.setAttribute(`opacity`, String(e * 0.85)));
      let t = F(c / 0.9, 0, 1),
        l = Math.max(0, 1 - t);
      (i.setAttribute(
        `transform`,
        `scale(${(0.35 + 0.65 * l ** 0.6).toFixed(3)} ${l.toFixed(3)})`,
      ),
        i.setAttribute(`opacity`, l < 0.04 ? `0` : `1`),
        a.setAttribute(
          `transform`,
          `scale(${(0.35 + 0.65 * t).toFixed(3)} ${(0.4 + 0.6 * t).toFixed(3)})`,
        ),
        (o.textContent = `${Math.round(18 + 8 * t)}°`));
    };
  u();
  let d = [],
    f = 0;
  return (
    (e.draw = (e, t, n) => {
      for (f += n * 6; f > 1; )
        (f--,
          d.push({
            x: 432,
            y: 420 + Math.random() * 40,
            vx: -58 - Math.random() * 24,
            vy: 4 + Math.random() * 14,
            age: 0,
            life: 1.8 + Math.random() * 0.6,
            ph: Math.random() * 6.28,
          }));
      let r = dl([190, 238, 255], [255, 206, 150], F(c / 0.9, 0, 1));
      for (let i = d.length - 1; i >= 0; i--) {
        let a = d[i];
        ((a.age += n),
          a.age > a.life
            ? d.splice(i, 1)
            : ((a.x += a.vx * n),
              (a.y += a.vy * n),
              fl(
                e,
                a,
                t,
                0.7,
                6,
                r,
                Math.sin((a.age / a.life) * Math.PI) * 0.8,
              )));
      }
    }),
    {
      play: () =>
        new Promise((r) => {
          e.svg.classList.add(`ac-need-sun`);
          let i = null,
            a = 0,
            o = 0,
            s = 0,
            d = (t) => {
              (t.preventDefault(),
                n.setPointerCapture(t.pointerId),
                (o = e.toVB(t)[0]),
                (i = o - (650 + 300 * c)),
                (a = 0),
                W.tap());
            },
            f = (t) => {
              if (i === null) return;
              let n = e.toVB(t)[0];
              ((a = Math.max(a, Math.abs(n - o))),
                (l = Math.max(l, F((n - i - 650) / 300, 0, 1))));
            },
            p = () => {
              i !== null && ((i = null), a < 12 || l > 0.88) && (l = 1);
            };
          (n.addEventListener(`pointerdown`, d),
            n.addEventListener(`pointermove`, f),
            n.addEventListener(`pointerup`, p),
            n.addEventListener(`pointercancel`, p));
          let m = !1;
          t.loop((t, n) => {
            m ||
              ((c = Math.min(l, c + 0.24 * n)),
              u(),
              c >= (s + 1) / 8 && W.note(s++),
              c >= 0.999 &&
                ((m = !0),
                e.svg.classList.remove(`ac-need-sun`),
                W.sparkle(),
                r()));
          });
        }),
    }
  );
}

var id = [
  [315, 98],
  [315, 150],
  [312, 200],
  [300, 262],
  [245, 350],
  [170, 440],
  [215, 505],
  [330, 500],
  [440, 420],
  [535, 330],
  [528, 200],
  [470, 112],
  [390, 84],
];

var ad = [255, 143, 199];

var od = [120, 214, 255];

function sd(e) {
  let t = id.length;
  e = ((e % t) + t) % t;
  let n = Math.floor(e),
    r = e - n,
    [i, a, o, s] = [-1, 0, 1, 2].map((e) => id[(n + e + t) % t]),
    c = (e) =>
      0.5 *
      (2 * a[e] +
        (o[e] - i[e]) * r +
        (2 * i[e] - 5 * a[e] + 4 * o[e] - s[e]) * r * r +
        (3 * a[e] - i[e] - 3 * o[e] + s[e]) * r ** 3);
  return [c(0), c(1)];
}

function cd(e, t) {
  let n = [];
  return (
    (e.draw = (e, t, r) => {
      for (let i of n) {
        ((i.age += r),
          (i.sqV += (1 - i.sq) * 180 * r - i.sqV * 8 * r),
          (i.sq = F(i.sq + i.sqV * r, 0.6, 1.5)));
        let a = ad,
          o = Math.min(1, i.age * 4);
        if (i.where === `out`) {
          ((i.vx +=
            (i.bumps < 2 ? -150 : Math.sin(t * 0.7 + i.lane * 2) * 60) * r),
            (i.vy +=
              (Math.cos(t * 0.9 + i.lane * 2) * 50 +
                (150 + i.lane * 48 - i.y) * 0.9) *
              r));
          let e = Math.exp(-r * 0.6);
          ((i.vx *= e),
            (i.vy *= e),
            (i.x += i.vx * r),
            (i.y += i.vy * r),
            i.x < 632 &&
              ((i.x = 632),
              i.vx < -40 && ((i.sqV -= 7), i.bumps++, W.plop()),
              (i.vx = Math.abs(i.vx) * 0.75 + 20)),
            i.x > 950 && (i.vx -= 200 * r));
          for (let e of n) {
            if (e === i || e.where !== `out`) continue;
            let t = i.x - e.x,
              n = i.y - e.y,
              a = Math.hypot(t, n) || 1;
            a < 70 &&
              ((i.vx += (t / a) * 160 * r), (i.vy += (n / a) * 160 * r));
          }
        } else {
          let e = Math.floor(i.s / id.length);
          i.s += r * 1.25;
          let t = ((i.s % id.length) + id.length) % id.length,
            [n, s] = sd(i.s),
            c = t > 0.7 && t < 2.7,
            l = c ? 0.5 : 1,
            u = F(i.age / 1.4, 0, 1),
            d = u * u * (3 - 2 * u);
          ((i.x =
            i.x0 +
            (n + (t < 4 || t > 12 ? i.lane * 38 : i.lane * 12) - i.x0) * d),
            (i.y = i.y0 + (s + (t >= 4 ? i.lane * 12 : 0) - i.y0) * d),
            c && (o *= 0.62 * l + 0.31));
          let f =
            t < 1.2 ? 0 : t < 2.6 ? (t - 1.2) / 1.4 : F(1 - (t - 6) / 5, 0, 1);
          ((a = i.s < 0 ? ad : dl(ad, od, f)),
            Math.floor(i.s / id.length) > e && W.gulp());
        }
        ld(e, i, t, 25 * o, a);
      }
    }),
    {
      spray: (r, i, a) =>
        new Promise((o) => {
          let s = `spray-${r}`,
            c = nd(e, `ac-bottle`, i, a, ru(`ac-ring-${s}`));
          e.svg.classList.add(`ac-need-${s}`);
          let l = 0,
            u = () => {
              if (l >= 5) return;
              (c.classList.remove(`press`),
                c.getBoundingClientRect(),
                c.classList.add(`press`),
                W.spray(),
                W.note(l));
              let t = i - 34,
                u = a - 64;
              (n.push({
                where: r,
                x: t,
                y: u,
                vx: -120,
                vy: -30,
                age: 0,
                sq: 1,
                sqV: 6,
                bumps: 0,
                s: r === `in` ? -4.6 : 0,
                x0: t,
                y0: u,
                lane: r === `in` ? [0, 1, -1, 2, -2][l] : l,
              }),
                ++l === 5 && (e.svg.classList.remove(`ac-need-${s}`), o()));
            };
          (c.addEventListener(`pointerdown`, u),
            t.add(() => c.removeEventListener(`pointerdown`, u)));
        }),
    }
  );
}

function ld(e, t, n, r, i) {
  if (r < 1) return;
  let a = i.join(`,`);
  (e.save(), e.translate(t.x, t.y), e.scale(t.sq, 1 / t.sq));
  let o = e.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 2);
  (o.addColorStop(0, `rgba(${a},.45)`),
    o.addColorStop(1, `rgba(${a},0)`),
    (e.fillStyle = o),
    e.beginPath(),
    e.arc(0, 0, r * 2, 0, Math.PI * 2),
    e.fill());
  let s = Math.sin(n * 3 + t.lane * 1.7) * r * 0.05,
    c = (t, n, i) => {
      ((e.fillStyle = t), e.beginPath());
      for (let [t, a, o] of [
        [-0.75, 0.15, 0.58],
        [0.78, 0.18, 0.55],
        [-0.3, -0.42, 0.66],
        [0.38, -0.36, 0.6],
        [0, 0.22, 0.82],
      ])
        (e.moveTo(t * r + o * r * i, a * r + n),
          e.arc(
            t * r,
            a * r + n + (t < 0 ? s : -s),
            o * r * i,
            0,
            Math.PI * 2,
          ));
      e.fill();
    };
  (c(`rgb(${dl(i, [90, 50, 140], 0.22).join(`,`)})`, r * 0.09, 1),
    c(`rgb(${a})`, 0, 0.98),
    (e.fillStyle = `rgba(255,255,255,.55)`),
    e.beginPath(),
    e.ellipse(-r * 0.42, -r * 0.68, r * 0.24, r * 0.13, -0.5, 0, Math.PI * 2),
    e.fill(),
    (e.fillStyle = `#4a1f55`));
  let l = Math.sin(n * 0.8 + t.lane * 2.1) > 0.985;
  for (let t of [-1, 1])
    ((e.fillStyle = `#4a1f55`),
      e.beginPath(),
      e.ellipse(
        t * r * 0.33,
        0,
        r * 0.11,
        r * (l ? 0.03 : 0.15),
        0,
        0,
        Math.PI * 2,
      ),
      e.fill(),
      (e.fillStyle = `rgba(255,255,255,.4)`),
      e.beginPath(),
      e.ellipse(t * r * 0.62, r * 0.24, r * 0.14, r * 0.08, 0, 0, Math.PI * 2),
      e.fill());
  ((e.fillStyle = `#4a1f55`),
    e.beginPath(),
    e.arc(0, r * 0.17, r * 0.13, 0, Math.PI),
    e.fill(),
    e.restore());
}

var ud = 35;

var dd = 45;

var fd = 33;

var pd = {
  id: `why-ac-blows-cold`,
  date: `2026-12-23`,
  emoji: `🧊`,
  thumb: su,
  cover({ stage: e, scope: t }, n) {
    let r = n === `intro`,
      i = ul(
        e,
        t,
        r ? { season: `summer`, power: !1, room: fd } : { season: `summer` },
      );
    (r && (i.roomRate = 2), ml(i, t, r), r && i.focus(`in`));
  },
  guesses: [
    {
      id: `ice`,
      icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <rect x="5" y="12" width="70" height="40" rx="12" fill="#fbfaff"/><rect x="14" y="18" width="52" height="28" rx="7" fill="#272a58"/>
  <g stroke="#fff" stroke-width="2"><rect x="19" y="25" width="18" height="18" rx="5" fill="#a9e3ff" transform="rotate(-6 28 34)"/><rect x="41" y="24" width="19" height="19" rx="5" fill="#c9efff" transform="rotate(7 50 34)"/></g>
  <g fill="#1f4d7a"><circle cx="25" cy="34" r="1.5"/><circle cx="31" cy="33.500" r="1.5"/><circle cx="47" cy="33" r="1.5"/><circle cx="54" cy="34" r="1.5"/></g>
  <g stroke="#9be3ff" stroke-width="4" fill="none" stroke-linecap="round"><path d="M26 59 q-4 5 0 11"/><path d="M40 59 q-4 5 0 11"/><path d="M54 59 q-4 5 0 11"/></g>
</svg>`,
      correct: !1,
      async play(e) {
        let { stage: t, owl: n, scope: r } = e,
          i = rd(ul(t, r, { season: `summer` }), r),
          a = [
            { label: L(`ice.choices.yes`), value: `yes` },
            { label: L(`ice.choices.no`), value: `no` },
          ],
          o = await G(e, L(`ice.predict`), a);
        (n.say(L(`ice.go`)),
          await i.play(),
          await n.say(L(`ice.look`)),
          await q(e, a, `yes`, L(`ice.retry`)),
          await n.talk([K(o, `yes`), ...L(`ice.after`)]),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `wind`,
      icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <circle cx="66" cy="14" r="8" fill="#ffd23f"/>
  <path d="M36 42 L56 26 L76 42 V70 H36Z" fill="#ffb86e"/><path d="M32 44 L56 24 L79 43" stroke="#ff6b9a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="48" y="50" width="16" height="14" rx="4" fill="#fff4d8"/>
  <g stroke="#9be3ff" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M4 46 H24 q8 0 8 -7 q0 -6 -6 -6 q-4 0 -5 4"/><path d="M8 56 H42"/><path d="M4 66 H26 q6 0 6 5 q0 5 -5 5"/></g>
  <path d="M39 50 L45 56 L39 62" stroke="#9be3ff" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
      correct: !1,
      async play(e) {
        let { stage: t, owl: n, scope: r } = e,
          i = ul(t, r, { season: `summer` });
        i.q(`#ac-remote`).classList.add(`ac-hide`);
        let a = cd(i, r),
          o = [
            { label: L(`wind.choices.yes`), value: `yes` },
            { label: L(`wind.choices.no`), value: `no` },
          ],
          s = await G(e, L(`wind.predict`), o);
        (i.focus(`all`),
          n.say(L(`wind.go`)),
          await a.spray(`out`, 715, 418),
          await r.wait(4200),
          await n.say(L(`wind.look`)),
          await q(e, o, `no`, L(`wind.retry`)),
          await n.talk([K(s, `no`), ...L(`wind.after`)]),
          i.focus(`in`),
          await a.spray(`in`, 470, 468),
          n.say(L(`wind.watch`)),
          await r.wait(9500),
          await n.talk(L(`wind.end`)),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `out`,
      icon: cu,
      correct: !0,
      async play(e) {
        let { stage: t, owl: n, scope: r } = e,
          i = ul(t, r, { season: `summer`, room: fd });
        ((i.roomRate = 0), i.label(`ou`, L(`out.outdoorUnit`)));
        let a = [
            { label: L(`out.choices.warmer`), value: `warmer` },
            { label: L(`out.choices.colder`), value: `colder` },
          ],
          o = await G(e, L(`out.predict`), a);
        (i.label(`ou`, null),
          i.focus(`out`),
          i.hint(`drag`),
          n.say(L(`out.go`)),
          await i.dragThermo(),
          i.hint(null),
          await i.measure(ud, dd),
          await n.say(L(`out.look`, { n: ud })),
          await q(e, a, `warmer`, L(`out.retry`, { n: ud })),
          await n.talk([K(o, `warmer`), ...L(`out.after`)]),
          await i.focus(`in`));
        let s = ed(e, i);
        (await s.goggles(),
          n.say(L(`out.grab`)),
          await s.play({
            taken: (e) => e === 1 && void i.focus(`all`),
            out: (e) => {
              let t = i.room;
              (r.tween(
                500,
                (n) => (i.room = Math.max(fd - e, t + (fd - e - t) * n)),
              ),
                e === 1 && n.say(L(`out.first`)),
                e === 4 && n.say(L(`out.more`)));
            },
          }),
          await r.wait(900),
          await n.talk(L(`out.done`, { n: 7 })),
          await n.waitTap(),
          await s.off(),
          await n.say(L(`out.end`)),
          await e.next(H(`foundIt`)));
      },
    },
  ],
  badge: `🧊`,
};

export { pd as coldAirLesson };
