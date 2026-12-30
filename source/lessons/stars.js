// Reorganized from the original local reference build; see source/README.md.
import { element as P, clamp as F, easeInOut as en } from "../engine/dom.js";
import { soundEffects as W } from "../audio/effects.js";
import { ea, starsText as V, uiText as H } from "../locales/index.js";

var o0 = (e, t, n) => e.map((e, r) => Math.round(e + (t[r] - e) * n));

var s0 = (e) => `rgb(${e[0]},${e[1]},${e[2]})`;

var c0 = class {
  twinkle;
  space;
  canvas;
  ctx;
  stars = [];
  sparks = [];
  W = 0;
  H = 0;
  constructor(e, t, n = {}) {
    ((this.twinkle = n.twinkle ?? 0.85),
      (this.space = n.space ?? 0),
      (this.canvas = P(`canvas`, { class: `sky` })),
      e.prepend(this.canvas),
      (this.ctx = this.canvas.getContext(`2d`)),
      this.makeStars(n.count ?? 190));
    let r = () => {
        let t = e.getBoundingClientRect(),
          n = Math.min(2, window.devicePixelRatio || 1);
        ((this.W = t.width),
          (this.H = t.height),
          (this.canvas.width = Math.round(t.width * n)),
          (this.canvas.height = Math.round(t.height * n)),
          this.ctx.setTransform(n, 0, 0, n, 0, 0));
      },
      i = new ResizeObserver(r);
    (i.observe(e),
      r(),
      t.add(() => i.disconnect()),
      t.loop((e, t) => this.draw(e, t)),
      n.interactive &&
        this.canvas.addEventListener(`pointerdown`, (e) => {
          let t = this.canvas.getBoundingClientRect(),
            n = e.clientX - t.left,
            r = e.clientY - t.top,
            i = null,
            a = 50;
          for (let e of this.stars) {
            let t = Math.hypot(e.x * this.W - n, e.y * this.H - r);
            t < a && ((a = t), (i = e));
          }
          (i && (i.flash = 1),
            this.burst(i ? i.x * this.W : n, i ? i.y * this.H : r),
            W.sparkle());
        }));
  }
  makeStars(e) {
    let t = Math.random;
    for (let n = 0; n < e; n++) {
      let e = t() < 0.09;
      this.stars.push({
        x: t(),
        y: t() ** 1.15 * 0.92,
        r: e ? 2.4 + t() * 1.6 : 0.6 + t() * 1.4,
        base: 0.45 + t() * 0.55,
        f: [4 + t() * 5, 7 + t() * 6, 11 + t() * 8],
        p: [t() * 6.28, t() * 6.28, t() * 6.28],
        hue: [48, 200, 0, 220, 30][Math.floor(t() * 5)],
        big: e,
        flash: 0,
      });
    }
  }
  burst(e, t) {
    for (let n = 0; n < 14; n++) {
      let r = (n / 14) * Math.PI * 2,
        i = 60 + Math.random() * 90;
      this.sparks.push({
        x: e,
        y: t,
        vx: Math.cos(r) * i,
        vy: Math.sin(r) * i,
        life: 1,
      });
    }
  }
  draw(e, t) {
    let { ctx: n, W: r, H: i } = this;
    if (!r || !i) return;
    let a = this.space,
      o = n.createLinearGradient(0, 0, 0, i);
    (o.addColorStop(0, s0(o0([9, 14, 46], [2, 2, 10], a))),
      o.addColorStop(0.7, s0(o0([28, 30, 92], [5, 6, 20], a))),
      o.addColorStop(1, s0(o0([62, 52, 128], [8, 8, 26], a))),
      (n.fillStyle = o),
      n.fillRect(0, 0, r, i));
    for (let o of this.stars) {
      let s = this.twinkle * (0.55 + 0.45 * o.y),
        c =
          (Math.sin(e * o.f[0] + o.p[0]) +
            0.7 * Math.sin(e * o.f[1] + o.p[1]) +
            0.5 * Math.sin(e * o.f[2] + o.p[2])) /
          2.2;
      o.flash = Math.max(0, o.flash - t * 1.5);
      let l = Math.min(1, o.base * (1 - s * 0.55 + s * 0.55 * c) + o.flash),
        u = o.r * (1 + s * 0.08 * c + o.flash * 1.5) * (1 + a * 0.15),
        d = o.x * r,
        f = o.y * i,
        p = o.hue + s * c * 40,
        m = 82 + 14 * l;
      if (((n.globalAlpha = Math.max(0.05, l)), o.big || o.flash > 0)) {
        let e = n.createRadialGradient(d, f, 0, d, f, u * 5);
        (e.addColorStop(0, `hsla(${p},90%,${m}%,0.9)`),
          e.addColorStop(1, `hsla(${p},90%,${m}%,0)`),
          (n.fillStyle = e),
          n.beginPath(),
          n.arc(d, f, u * 5, 0, Math.PI * 2),
          n.fill(),
          (n.strokeStyle = `hsla(${p},90%,95%,${0.6 * l})`),
          (n.lineWidth = 1.2),
          n.beginPath(),
          n.moveTo(d - u * 4, f),
          n.lineTo(d + u * 4, f),
          n.moveTo(d, f - u * 4),
          n.lineTo(d, f + u * 4),
          n.stroke());
      }
      ((n.fillStyle = `hsl(${p},85%,${m}%)`),
        n.beginPath(),
        n.arc(d, f, u, 0, Math.PI * 2),
        n.fill());
    }
    ((n.globalAlpha = 1),
      (this.sparks = this.sparks.filter((e) => e.life > 0)));
    for (let e of this.sparks)
      ((e.x += e.vx * t),
        (e.y += e.vy * t),
        (e.vx *= 0.94),
        (e.vy *= 0.94),
        (e.life -= t * 1.4),
        (n.globalAlpha = Math.max(0, e.life)),
        (n.fillStyle = `#ffe27a`),
        n.beginPath(),
        n.arc(e.x, e.y, 2.5 * e.life + 0.5, 0, Math.PI * 2),
        n.fill());
    n.globalAlpha = 1;
  }
};

function l0(e, t) {
  let n = P(`canvas`, { class: `sky` });
  e.append(n);
  let r = n.getContext(`2d`),
    i = 0,
    a = 0,
    o = () => {
      let t = e.getBoundingClientRect(),
        o = Math.min(2, window.devicePixelRatio || 1);
      ((i = t.width),
        (a = t.height),
        (n.width = Math.round(i * o)),
        (n.height = Math.round(a * o)),
        r.setTransform(o, 0, 0, o, 0, 0));
    },
    s = new ResizeObserver(o);
  (s.observe(e), o(), t.add(() => s.disconnect()));
  let c = { target: 0.6, wind: 0.6, seen: 1 },
    l = Math.random,
    u = Array.from({ length: 16 }, () => ({
      x: l(),
      y: l(),
      rx: 0.06 + l() * 0.1,
      ry: 0.03 + l() * 0.05,
      v: 0.04 + l() * 0.08,
    })),
    d = Array.from({ length: 70 }, () => ({
      x: l(),
      y: 0.04 + l() * 0.24,
      r: 0.6 + l() * 1.2,
      p: l() * 6.28,
      f: 6 + l() * 9,
    })),
    f = 0,
    p = 0;
  return (
    t.loop((e, t) => {
      if (!i || !a) return;
      c.wind += (c.target - c.wind) * Math.min(1, t * 6);
      let n = c.wind;
      ((f += t * n), (p += t * (0.5 + n * 4)));
      let o = i < 600,
        s = o ? a * 0.38 : a * 0.3,
        l = a * 0.76,
        m = a * 0.8,
        h = i * 0.5,
        g = o ? 196 : a * 0.17,
        _ = i * 0.5,
        v = o ? Math.max(m + 14, Math.min(a * 0.9, a - 116)) : a * 0.9,
        y = r.createLinearGradient(0, 0, 0, a);
      (y.addColorStop(0, `#070b2c`),
        y.addColorStop(1, `#232563`),
        (r.fillStyle = y),
        r.fillRect(0, 0, i, a));
      for (let t of d)
        ((r.globalAlpha = Math.max(
          0.08,
          0.75 - 0.6 * n * (0.5 + 0.5 * Math.sin(e * t.f + t.p)),
        )),
          (r.fillStyle = `#dfe4ff`),
          r.beginPath(),
          r.arc(t.x * i, t.y * a, t.r, 0, 6.28),
          r.fill());
      r.globalAlpha = 1;
      let b = r.createLinearGradient(0, s, 0, l);
      (b.addColorStop(0, `rgba(110,180,255,0.06)`),
        b.addColorStop(1, `rgba(110,180,255,0.26)`),
        (r.fillStyle = b),
        r.fillRect(0, s, i, l - s));
      for (let e of u) {
        let t = (((e.x + f * e.v * 6) % 1.2) - 0.1) * i,
          o = s + e.y * (l - s);
        ((r.fillStyle = `rgba(190,225,255,${0.05 + 0.1 * n})`),
          r.beginPath(),
          r.ellipse(t, o, e.rx * i, e.ry * a * (1 + n * 0.5), 0, 0, 6.28),
          r.fill());
      }
      ((r.strokeStyle = `rgba(200,230,255,0.35)`), (r.lineWidth = 2));
      for (let e = 0; e < 5; e++) {
        let t = s + ((e + 0.5) / 5) * (l - s);
        r.beginPath();
        for (let a = 0; a <= i; a += 12) {
          let i = t + Math.sin(a * 0.025 + p + e * 1.3) * (2 + n * 10);
          a === 0 ? r.moveTo(a, i) : r.lineTo(a, i);
        }
        r.stroke();
      }
      ((r.fillStyle = `rgba(220,238,255,0.85)`),
        (r.font = `bold 20px ${ea()}`),
        r.fillText(V(`thickAir`), 16, s + (o ? 26 : 30)),
        (r.fillStyle = `#1d6b52`),
        r.beginPath(),
        r.moveTo(0, m),
        r.quadraticCurveTo(i * 0.3, m - 18, i * 0.6, m - 4),
        r.quadraticCurveTo(i * 0.85, m + 6, i, m - 8),
        r.lineTo(i, a),
        r.lineTo(0, a),
        r.fill());
      let x = [
          [h, g],
          [h, s],
        ],
        S = h;
      for (let t = 1; t <= 14; t++) {
        let r =
          Math.sin(e * 2.2 + t * 0.55) * 0.6 +
          Math.sin(e * 3.7 - t * 0.9) * 0.4;
        ((S += r * n * i * 0.011), x.push([S, s + ((l - s) * t) / 14]));
      }
      x.push([S, v - 14]);
      let C = S - _,
        w = F(1 - Math.abs(C) / (i * 0.035), 0.08, 1);
      ((c.seen += (w - c.seen) * Math.min(1, t * 14)),
        (r.lineCap = `round`),
        (r.lineJoin = `round`));
      let T = () => {
        (r.beginPath(), r.moveTo(x[0][0], x[0][1]));
        for (let e = 1; e < x.length - 1; e++) {
          let t = (x[e][0] + x[e + 1][0]) / 2,
            n = (x[e][1] + x[e + 1][1]) / 2;
          r.quadraticCurveTo(x[e][0], x[e][1], t, n);
        }
        let e = x[x.length - 1];
        r.lineTo(e[0], e[1]);
      };
      for (let [e, t] of [
        [12, 0.16],
        [4, 0.95],
      ])
        ((r.strokeStyle = `rgba(255,226,122,${t})`),
          (r.lineWidth = e),
          T(),
          r.stroke());
      let E = x
          .slice(1)
          .map((e, t) => Math.hypot(e[0] - x[t][0], e[1] - x[t][1])),
        D = E.reduce((e, t) => e + t, 0);
      for (let t = 0; t < 7; t++) {
        let n = ((e * 0.35 + t / 7) % 1) * D,
          i = 0;
        for (; i < E.length - 1 && n > E[i]; ) n -= E[i++];
        let a = E[i] ? n / E[i] : 0,
          o = x[i][0] + (x[i + 1][0] - x[i][0]) * a,
          s = x[i][1] + (x[i + 1][1] - x[i][1]) * a;
        ((r.fillStyle = `#fff6c9`),
          r.beginPath(),
          r.arc(o, s, 4, 0, 6.28),
          r.fill());
      }
      (u0(r, h, g, 22, 1), d0(r, _, v, Math.min(46, i * 0.08), C));
      let O = Math.min(o ? 110 : 150, i * 0.28),
        k = i - O - 16,
        A = o ? 166 : 72;
      ((r.fillStyle = `rgba(8,10,40,0.85)`),
        f0(r, k, A, O, O + 30, 18),
        r.fill(),
        (r.strokeStyle = `rgba(255,255,255,0.35)`),
        (r.lineWidth = 3),
        r.stroke(),
        u0(r, k + O / 2, A + O / 2, O * (0.12 + 0.18 * c.seen), c.seen),
        (r.fillStyle = `#fff`),
        (r.font = `bold 16px ${ea()}`),
        (r.textAlign = `center`),
        r.fillText(V(`air.youSee`), k + O / 2, A + O + 18),
        (r.textAlign = `left`));
    }),
    { setWind: (e) => (c.target = e) }
  );
}

function u0(e, t, n, r, i) {
  let a = e.createRadialGradient(t, n, 0, t, n, r * 3);
  (a.addColorStop(0, `rgba(255,230,120,${0.7 * i})`),
    a.addColorStop(1, `rgba(255,230,120,0)`),
    (e.fillStyle = a),
    e.beginPath(),
    e.arc(t, n, r * 3, 0, 6.28),
    e.fill(),
    (e.globalAlpha = 0.25 + 0.75 * i),
    (e.fillStyle = `#ffd23f`),
    e.beginPath());
  for (let i = 0; i < 10; i++) {
    let a = -Math.PI / 2 + (i * Math.PI) / 5,
      o = i % 2 ? r * 0.45 : r;
    e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
  }
  (e.closePath(), e.fill(), (e.globalAlpha = 1));
}

function d0(e, t, n, r, i) {
  ((e.fillStyle = `#fff`),
    e.beginPath(),
    e.moveTo(t - r, n),
    e.quadraticCurveTo(t, n - r * 0.9, t + r, n),
    e.quadraticCurveTo(t, n + r * 0.9, t - r, n),
    e.fill());
  let a = t + F(i * 0.15, -r * 0.3, r * 0.3);
  ((e.fillStyle = `#4cc9f0`),
    e.beginPath(),
    e.arc(a, n - r * 0.05, r * 0.38, 0, 6.28),
    e.fill(),
    (e.fillStyle = `#10123a`),
    e.beginPath(),
    e.arc(a, n - r * 0.05, r * 0.2, 0, 6.28),
    e.fill(),
    (e.fillStyle = `#fff`),
    e.beginPath(),
    e.arc(a + r * 0.1, n - r * 0.15, r * 0.07, 0, 6.28),
    e.fill());
}

function f0(e, t, n, r, i, a) {
  (e.beginPath(),
    e.moveTo(t + a, n),
    e.arcTo(t + r, n, t + r, n + i, a),
    e.arcTo(t + r, n + i, t, n + i, a),
    e.arcTo(t, n + i, t, n, a),
    e.arcTo(t, n, t + r, n, a),
    e.closePath());
}

var p0 = `
<svg viewBox="0 0 80 150" aria-hidden="true">
  <g class="flame">
    <path d="M28 112 Q40 150 52 112 Z" fill="#ff8a3d"/>
    <path d="M33 112 Q40 138 47 112 Z" fill="#ffe27a"/>
  </g>
  <path d="M16 92 L4 120 L22 110 Z" fill="#ff6b9a"/>
  <path d="M64 92 L76 120 L58 110 Z" fill="#ff6b9a"/>
  <path d="M40 4 C64 28 64 80 60 112 L20 112 C16 80 16 28 40 4 Z" fill="#f4f1ff"/>
  <path d="M40 4 C50 14 56 26 58 38 L22 38 C24 26 30 14 40 4 Z" fill="#ff6b9a"/>
  <circle cx="40" cy="62" r="12" fill="#4cc9f0" stroke="#8f6ff0" stroke-width="5"/>
  <circle cx="36" cy="58" r="3.5" fill="#fff" opacity=".8"/>
  <rect x="26" y="104" width="28" height="8" rx="3" fill="#8f6ff0"/>
</svg>`;

var m0 = `
<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 40 Q60 10 130 34 T260 28 T400 36 L400 100 L0 100 Z" fill="#1d6b52"/>
  <path d="M0 62 Q90 38 190 58 T400 56 L400 100 L0 100 Z" fill="#23875f"/>
</svg>`;

var h0 = `
<svg viewBox="0 0 200 110" aria-hidden="true">
  <path d="M40 100 Q4 100 8 72 Q12 48 42 52 Q46 18 84 20 Q110 0 136 26 Q170 18 178 50 Q200 58 194 82 Q188 102 160 100 Z" fill="#cfd6ff"/>
  <path d="M40 100 Q20 100 18 86 Q60 96 100 84 Q150 96 192 80 Q188 102 160 100 Z" fill="#a9b3ec"/>
  <circle cx="78" cy="64" r="5" fill="#5a5f9a"/>
  <circle cx="122" cy="64" r="5" fill="#5a5f9a"/>
  <path d="M90 78 Q100 86 110 78" stroke="#5a5f9a" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;

var g0 = () => [
  { label: V(`will.yes`), value: `yes` },
  { label: V(`will.no`), value: `no` },
];

var _0 = () => [
  { label: V(`see.yes`), value: `yes` },
  { label: V(`will.no`), value: `no` },
];

import { predict as G, chooseUntilCorrect as q, predictionFeedback as K } from "../engine/scene.js";
export const starsLesson = {
    id: `why-stars-twinkle`,
    date: `2026-12-21`,
    emoji: `✨`,
    thumb: `
<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="th-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1a2366"/><stop offset=".6" stop-color="#3d3a9c"/><stop offset="1" stop-color="#8a66c9"/>
    </linearGradient>
    <radialGradient id="th-glow"><stop offset="0" stop-color="#fff3b8" stop-opacity=".95"/><stop offset=".4" stop-color="#ffe27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>
    <symbol id="th-s" viewBox="-10 -10 20 20" overflow="visible">
      <circle r="10" fill="url(#th-glow)"/>
      <path d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8 Z" fill="#fff7d6"/>
    </symbol>
  </defs>
  <rect width="320" height="180" fill="url(#th-sky)"/>
  <g fill="#fff">
    <circle class="th-dot" cx="20" cy="18" r="1.2"/>
    <circle class="th-dot" cx="58" cy="44" r="1" style="animation-delay:.5s"/>
    <circle class="th-dot" cx="112" cy="16" r="1.3" style="animation-delay:.9s"/>
    <circle class="th-dot" cx="150" cy="56" r="1" style="animation-delay:.3s"/>
    <circle class="th-dot" cx="188" cy="22" r="1.1" style="animation-delay:1.1s"/>
    <circle class="th-dot" cx="300" cy="20" r="1.2" style="animation-delay:.7s"/>
    <circle class="th-dot" cx="306" cy="78" r="1" style="animation-delay:.2s"/>
    <circle class="th-dot" cx="22" cy="80" r="1" style="animation-delay:.6s"/>
    <circle class="th-dot" cx="196" cy="74" r="1" style="animation-delay:1.3s"/>
    <circle class="th-dot" cx="96" cy="76" r=".9" style="animation-delay:.4s"/>
  </g>
  <use href="#th-s" class="th-tw" x="228" y="22" width="48" height="48"/>
  <use href="#th-s" class="th-tw" x="132" y="26" width="22" height="22" style="animation-delay:.6s"/>
  <use href="#th-s" class="th-tw" x="276" y="84" width="18" height="18" style="animation-delay:1.1s"/>
  <use href="#th-s" class="th-tw" x="40" y="30" width="20" height="20" style="animation-delay:.9s"/>
  <use href="#th-s" class="th-tw" x="176" y="66" width="14" height="14" style="animation-delay:.3s"/>
  <!-- far hill + house -->
  <path d="M0 132 Q70 104 150 122 Q230 140 320 112 L320 180 L0 180 Z" fill="#4b3f9e"/>
  <g transform="translate(246 108)">
    <path d="M0 14 L12 3 L24 14 Z" fill="#2c2570"/>
    <rect x="3" y="14" width="18" height="14" fill="#352d82"/>
    <rect x="9" y="18" width="6" height="6" rx="1" fill="#ffd23f"/>
  </g>
  <!-- near hill -->
  <path d="M0 146 Q90 118 190 146 Q260 164 320 150 L320 180 L0 180 Z" fill="#2f8a63"/>
  <path d="M0 164 Q120 148 230 166 L320 172 L320 180 L0 180 Z" fill="#37a072"/>
  <!-- owl with telescope -->
  <g transform="translate(74 94) scale(.42)">
    <path d="M28 34 L20 6 L48 24 Z" fill="#6a4fd0"/><path d="M92 34 L100 6 L72 24 Z" fill="#6a4fd0"/>
    <ellipse cx="60" cy="74" rx="45" ry="52" fill="#8f6ff0"/>
    <ellipse cx="60" cy="94" rx="29" ry="30" fill="#d6c9ff"/>
    <circle cx="42" cy="52" r="19" fill="#fff"/><circle cx="78" cy="52" r="19" fill="#fff"/>
    <circle cx="48" cy="46" r="9" fill="#1d1640"/><circle cx="84" cy="46" r="9" fill="#1d1640"/>
    <circle cx="51" cy="43" r="3" fill="#fff"/><circle cx="87" cy="43" r="3" fill="#fff"/>
    <path d="M54 64 L66 64 L60 75 Z" fill="#ffb627"/>
    <g transform="rotate(-30 80 50)">
      <rect x="74" y="40" width="76" height="20" rx="7" fill="#ff6b9a"/>
      <rect x="140" y="34" width="16" height="32" rx="5" fill="#ffd23f"/>
      <rect x="70" y="42" width="12" height="16" rx="4" fill="#ffd23f"/>
    </g>
    <ellipse cx="98" cy="78" rx="13" ry="10" fill="#6a4fd0"/>
    <path d="M30 18 Q60 0 90 18 L86 26 Q60 12 34 26 Z" fill="#ff6b9a"/>
  </g>
</svg>`,
    cover({ stage: e, scope: t }) {
      new c0(e, t, { twinkle: 0.85, interactive: !0 });
    },
    guesses: [
      {
        id: `blink`,
        icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M40 6 L49.5 28 L73 30 L55 45.5 L60.5 69 L40 56.5 L19.5 69 L25 45.5 L7 30 L30.5 28 Z" fill="#ffd23f" stroke="#ffb627" stroke-width="4" stroke-linejoin="round"/>
  <path d="M27 41 q5 -5 10 0" stroke="#3b2a00" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="49" cy="39.5" r="4" fill="#3b2a00"/>
  <path d="M33 49 q7 6 14 0" stroke="#3b2a00" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="26" cy="48" r="3.5" fill="#ff8fb0" opacity=".7"/><circle cx="54" cy="48" r="3.5" fill="#ff8fb0" opacity=".7"/>
</svg>`,
        correct: !1,
        async play(e) {
          let { stage: t, owl: n, scope: r } = e,
            i = new c0(t, r, { twinkle: 0.9 }),
            a = P(`div`, { class: `s-atmo` }, P(`span`, {}, V(`thickAir`))),
            o = P(`div`, { class: `s-ground`, html: m0 }),
            s = P(`div`, { class: `s-earth` }),
            c = P(`div`, { class: `s-earth-label` }, V(`blink.thinAir`)),
            l = P(`div`, { class: `s-rocket`, html: p0 });
          t.append(a, o, s, c, l);
          let u = await G(e, V(`blink.predict`), g0()),
            d = P(`i`),
            f = P(
              `div`,
              { class: `s-fuel` },
              P(`div`, { class: `s-fuel-track` }, d),
              P(`span`, {}, V(`blink.fuel`)),
            );
          (t.append(f), n.say(V(`blink.go`)));
          let p = 0;
          (await new Promise((e) => {
            let n = () => {
              ((p = Math.min(100, p + 12.5)),
                (d.style.width = `${p}%`),
                W.tap(),
                l.classList.remove(`shake`),
                l.offsetWidth,
                l.classList.add(`shake`),
                p >= 100 && (t.removeEventListener(`pointerdown`, n), e()));
            };
            (t.addEventListener(`pointerdown`, n),
              r.add(() => t.removeEventListener(`pointerdown`, n)));
          }),
            f.remove(),
            await n.say(V(`blink.launch`)),
            W.whoosh(),
            t.classList.add(`launched`),
            await r.tween(3600, (e) => {
              let t = en(e);
              ((i.space = t), (i.twinkle = 0.9 * (1 - t)));
            }),
            await n.say(V(`blink.look`)),
            await q(e, _0(), `no`, V(`lookAgain`)),
            await n.talk([K(u, `no`), ...V(`blink.after`)]),
            t.classList.add(`look-back`),
            W.sparkle(),
            await r.wait(1800),
            await n.talk(V(`blink.earth`)),
            await e.next(H(`gotIt`)));
        },
      },
      {
        id: `clouds`,
        icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M50 8 l5.5 12.5 13.5 1.2 -10.3 9 3.1 13.3 -11.8 -7 -11.8 7 3.1 -13.3 -10.3 -9 13.5 -1.2z" fill="#ffd23f" stroke="#ffb627" stroke-width="3" stroke-linejoin="round"/>
  <path d="M18 68 Q4 68 6 54 Q8 42 22 44 Q24 28 42 30 Q56 24 62 40 Q76 40 76 54 Q76 68 62 68 Z" fill="#e3e7ff" stroke="#a9b3ec" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="34" cy="54" r="2.8" fill="#5a5f9a"/><circle cx="50" cy="54" r="2.8" fill="#5a5f9a"/>
  <path d="M38 60 q4 3 8 0" stroke="#5a5f9a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`,
        correct: !1,
        async play(e) {
          let { stage: t, owl: n, scope: r } = e;
          new c0(t, r, { twinkle: 0.9 });
          let i = [
            [8, 16],
            [52, 12],
            [30, 36],
            [68, 38],
            [14, 60],
            [56, 62],
          ].map(([e, t], n) =>
            P(`button`, {
              class: `s-cloud`,
              "aria-label": V(`clouds.cloud`),
              html: h0,
              style: {
                left: `${e}%`,
                top: `${t}%`,
                animationDelay: `${-n * 1.3}s`,
              },
            }),
          );
          t.append(...i);
          let a = await G(e, V(`clouds.predict`), g0()),
            o = i.length,
            s = P(`div`, { class: `s-counter` }, V(`clouds.left`, { n: o }));
          (t.append(s),
            n.say(V(`clouds.go`)),
            await new Promise((e) => {
              for (let t of i)
                (t.classList.add(`live`),
                  t.addEventListener(`pointerdown`, () => {
                    t.classList.contains(`poof`) ||
                      (t.classList.add(`poof`),
                      W.pop(),
                      o--,
                      (s.textContent = o
                        ? V(`clouds.left`, { n: o })
                        : V(`clouds.none`)),
                      setTimeout(() => t.remove(), 500),
                      o || e());
                  }));
            }),
            await r.wait(700),
            await n.say(V(`clouds.look`)),
            await q(e, _0(), `yes`, V(`lookAgain`)),
            await n.talk([K(a, `yes`), ...V(`clouds.after`)]),
            await e.next(H(`gotIt`)));
        },
      },
      {
        id: `air`,
        icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M60 6 l3.6 8.2 8.9.8 -6.8 5.9 2 8.7 -7.7 -4.6 -7.7 4.6 2 -8.7 -6.8 -5.9 8.9 -.8z" fill="#ffd23f" stroke="#ffb627" stroke-width="2.5" stroke-linejoin="round"/>
  <g stroke="#4cc9f0" stroke-width="5.5" fill="none" stroke-linecap="round">
    <path d="M8 40 H42 q10 0 10 -8 q0 -7 -7 -7 q-6 0 -6 6"/>
    <path d="M8 54 H56 q10 0 10 8 q0 7 -7 7 q-6 0 -6 -6"/>
  </g>
  <path d="M14 66 H32" stroke="#9be3f7" stroke-width="5.5" stroke-linecap="round"/>
</svg>`,
        correct: !0,
        async play(e) {
          let { stage: t, owl: n, scope: r } = e,
            i = l0(t, r),
            a = await G(e, V(`air.predict`), g0()),
            o = P(`input`, {
              type: `range`,
              min: `0`,
              max: `100`,
              value: `60`,
              "aria-label": V(`air.slider`),
            }),
            s = P(
              `div`,
              { class: `s-wind` },
              P(
                `div`,
                { class: `s-wind-label` },
                P(`span`, {}, V(`air.still`)),
                P(`b`, {}, V(`air.air`)),
                P(`span`, {}, V(`air.wild`)),
              ),
              o,
            );
          t.append(s);
          let c = !1,
            l = !1,
            u = () => {},
            d = () => {};
          (o.addEventListener(`input`, () => {
            let e = Number(o.value);
            (i.setWind(e / 100),
              e <= 8 && !c && ((c = !0), W.sparkle(), u()),
              e >= 85 && !l && ((l = !0), W.tap(), d()));
          }),
            n.say(V(`air.go`)),
            c || (await new Promise((e) => (u = e))),
            await n.say(V(`air.watch`)),
            await r.wait(2600),
            n.say(V(`air.shake`)),
            l || (await new Promise((e) => (d = e))),
            await r.wait(2600),
            await n.say(V(`air.look`)),
            await q(e, _0(), `no`, V(`air.retry`)),
            await n.talk([K(a, `no`), ...V(`air.after`)]),
            await e.next(H(`foundIt`)));
        },
      },
    ],
    badge: `🔭`,
  };
