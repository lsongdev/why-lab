// Reorganized from the original local reference build; see source/README.md.
import {
  fillEllipse as J,
  lf,
  X,
  mountCanvas as df,
  pf,
  Y,
  ff,
  hf,
} from "../engine/canvas.js";
import { soundEffects as W } from "../audio/effects.js";
import { fanText as B, uiText as H } from "../locales/index.js";
import {
  predict as G,
  chooseUntilCorrect as q,
  predictionFeedback as K,
} from "../engine/scene.js";

var s_ = (e) =>
  `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${e}s" repeatCount="indefinite"/>`;

var c_ = `M-6-5C-37-30-25-61 4-60C26-57 18-27 7-3Z`;

var l_ = (e, t, n = 0) =>
  `<g transform="scale(${e})"><g fill="${t}">${[0, 120, 240].map((e) => `<path transform="rotate(${e})" d="${c_}"/>`).join(``)}${n ? s_(n) : ``}</g></g>`;

var u_ = `
<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="fs-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48b6b8"/><stop offset="1" stop-color="#a9e4d3"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#fs-wall)"/>
  <rect y="146" width="320" height="34" fill="#e2aa6c"/><rect y="141" width="320" height="6" fill="#fff"/>
  <ellipse cx="112" cy="160" rx="42" ry="6" fill="#28144a" opacity=".18"/>
  <path d="M106 86V150" stroke="#e9e6ff" stroke-width="11"/><path d="M72 158Q74 141 106 141T140 158Q106 164 72 158Z" fill="#fff"/><circle cx="106" cy="150" r="3.500" fill="#3ddc84"/>
  <rect x="68" y="60" width="36" height="38" rx="14" fill="#c9c3f3"/>
  <g transform="translate(112 78) scale(.78 1)">
    <circle r="68" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-width="4"/>
    ${l_(1, `#ff7fa8`, 2.4)}
    <path d="${((e, t, n) => {
      let r = ``;
      for (let i = 0; i < n; i++) {
        let a = Math.cos((i / n) * Math.PI * 2),
          o = Math.sin((i / n) * Math.PI * 2);
        r += `M${(a * e).toFixed(1)} ${(o * e).toFixed(1)}L${(a * t).toFixed(1)} ${(o * t).toFixed(1)}`;
      }
      return r;
    })(12, 68, 22)}" stroke="#fff" stroke-opacity=".6" stroke-width="1.400"/>
    <circle r="68" fill="none" stroke="#fff" stroke-width="4"/><circle r="42" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.400"/>
    <circle r="12" fill="#ffd23f"/>
  </g>
  <g stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".85"><path d="M176 52q9-6 18 0t18 0"/><path d="M178 84q8-5 15 0"/><path d="M174 116q8-5 15 0t15 0"/></g>
  <g transform="translate(244 160) scale(1.150)">
  <ellipse cx="4" cy="0" rx="36" ry="5" fill="#28144a" opacity=".18"/>
  <path d="M24-11Q44-14 46-32" stroke="#f2b66d" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="6" cy="-23" r="25" fill="#f2b66d"/><ellipse cx="-6" cy="-20" rx="13" ry="17" fill="#fff3dc"/>
  <ellipse cx="-14" cy="-3" rx="9" ry="5.500" fill="#fff3dc"/><ellipse cx="6" cy="-3" rx="9" ry="5.500" fill="#fff3dc"/>
  <g stroke="#b9713c" stroke-width="13" fill="none" stroke-linecap="round"><path d="M2-81Q24-90 42-82"/></g>
  <ellipse cx="-2" cy="-62" rx="28" ry="26" fill="#f2b66d"/><ellipse cx="-14" cy="-53" rx="16" ry="12.500" fill="#fff3dc"/>
  <path d="M-8-45Q0-41 7-44" stroke="#ff6b9a" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g stroke="#1c2250" stroke-width="3.400" fill="none" stroke-linecap="round"><path d="M-27-64Q-23-69-19-64M-5-64Q-1-69 3-64"/><path d="M-20-54Q-13-47-7-54"/></g>
  <ellipse cx="-14" cy="-60" rx="5" ry="3.800" fill="#4a2c1a"/>
  <path d="M14-77Q36-82 56-68" stroke="#b9713c" stroke-width="14" fill="none" stroke-linecap="round"/></g>
</svg>`;

var d_ = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <path d="M52 36V77" stroke="#c98a4e" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(52 34)">${[`#ff6b9a`, `#ffd23f`, `#4cc9f0`, `#3ddc84`].map((e, t) => `<path transform="rotate(${t * 90})" d="M0 0L0-26Q20-24 18-10Z" fill="${e}"/>`).join(``)}<circle r="4.500" fill="#fff"/></g>
  <g stroke="#bfeaff" stroke-width="5" stroke-linecap="round" fill="none"><path d="M3 24H16q6 0 6-6"/><path d="M3 38H20"/><path d="M3 52H16q6 0 6 6"/></g>
</svg>`;

var f_ = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <g transform="translate(46 36)">${l_(0.55, `#ff7fa8`)}<circle r="6" fill="#fff"/></g>
  <path d="M26 30L8 56H20L14 76L36 48H23L31 30Z" fill="#ffd23f" stroke="#1c2160" stroke-width="3" stroke-linejoin="round"/>
</svg>`;

var p_ = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <g transform="translate(40 26)">${l_(0.4, `#ff7fa8`)}<circle r="5" fill="#fff"/></g>
  <path d="M18 46V54A22 22 0 0 0 62 54V46H49V54A9 9 0 0 1 31 54V46Z" fill="#8f6ff0"/>
  <path d="M18 46H31V53H18ZM49 46H62V53H49Z" fill="#fff"/>
  <g stroke="#ffd23f" stroke-width="4" stroke-linecap="round"><path d="M10 40L5 33M70 40L75 33"/></g>
</svg>`;

var m_ = Math.PI * 2;

var h_ = 0.68;

var g_ = (e, t, n, r) => {
  ((e.strokeStyle = t),
    (e.lineWidth = n),
    (e.lineCap = e.lineJoin = `round`),
    e.beginPath(),
    r(e),
    e.stroke());
};

var __ = (e, t, n, r = 0, i = 0) => J(e, r, i, t, t, n);

function e1(e, t, n, r = 0, i = `#ff7fa8`) {
  r > 0 && (e.save(), (e.globalAlpha *= r * 0.38), __(e, t, i), e.restore());
  let a = r > 0.05 ? 4 : 1;
  for (let o = a - 1; o >= 0; o--) {
    (e.save(),
      (e.globalAlpha *= o ? 0.2 * r : 1 - r * 0.5),
      e.rotate(n - o * 0.16),
      (e.fillStyle = i));
    for (let n = 0; n < 3; n++)
      (e.rotate(m_ / 3),
        e.beginPath(),
        e.moveTo(-t * 0.1, -t * 0.08),
        e.bezierCurveTo(
          -t * 0.62,
          -t * 0.5,
          -t * 0.42,
          -t * 1.02,
          t * 0.06,
          -t,
        ),
        e.bezierCurveTo(
          t * 0.44,
          -t * 0.95,
          t * 0.3,
          -t * 0.45,
          t * 0.12,
          -t * 0.05,
        ),
        e.fill());
    e.restore();
  }
}

function t1(e, t, n, r, i, a) {
  if (t !== `none`) {
    if (t === `blades`) return e1(e, n, r, i);
    if ((e.save(), e.rotate(r), t === `pizza`)) {
      (__(e, n, `#d98a3d`), __(e, n * 0.86, `#ffd45e`));
      for (let t = 0; t < 6; t++)
        g_(
          e,
          `#eeb03f`,
          n * 0.03,
          (e) => (
            e.moveTo(0, 0),
            e.lineTo(
              Math.cos((t * m_) / 6) * n * 0.86,
              Math.sin((t * m_) / 6) * n * 0.86,
            )
          ),
        );
      for (let t = 0; t < 6; t++) {
        let r = ((t + 0.5) * m_) / 6;
        (__(
          e,
          n * 0.14,
          `#e8503f`,
          Math.cos(r) * n * 0.58,
          Math.sin(r) * n * 0.58,
        ),
          __(
            e,
            n * 0.06,
            `#5fae4c`,
            Math.cos(r + 0.45) * n * 0.34,
            Math.sin(r + 0.45) * n * 0.34,
          ));
      }
    } else if (t === `lolly`) {
      __(e, n, `#fff`);
      let t = [`#ff6b9a`, `#fff`, `#4cc9f0`, `#fff`, `#ffd23f`, `#fff`];
      for (let r = 0; r < 12; r++) {
        ((e.fillStyle = t[r % 6]), e.beginPath(), e.moveTo(0, 0));
        for (let t = 0; t <= 8; t++)
          e.lineTo(
            Math.cos((r * m_) / 12 + t * 0.2) * (t / 8) * n * 0.94,
            Math.sin((r * m_) / 12 + t * 0.2) * (t / 8) * n * 0.94,
          );
        for (let t = 8; t >= 0; t--)
          e.lineTo(
            Math.cos(((r + 1) * m_) / 12 + t * 0.2) * (t / 8) * n * 0.94,
            Math.sin(((r + 1) * m_) / 12 + t * 0.2) * (t / 8) * n * 0.94,
          );
        e.fill();
      }
    } else {
      for (let t = 0; t < 12; t++)
        (e.save(),
          e.rotate((t * m_) / 12),
          J(e, n * 0.7, 0, n * 0.32, n * 0.17, t % 2 ? `#ffc21f` : `#ffd95a`),
          e.restore());
      (__(e, n * 0.48, `#a8693a`),
        e.rotate(-r + Math.sin(r) * 0.5),
        lf(e, 0, -n * 0.06, n * 0.17, `dizzy`, a));
    }
    e.restore();
  }
}

function n1(e, t, n, r, i, a) {
  let { a: o, t: s } = a,
    c = a.plug ?? 1,
    [l, u] = a.socket,
    d = l + (1 - c) * r * 0.36,
    f = u + (1 - c) * (i - u - 6);
  (g_(
    e,
    `#5b5690`,
    6,
    (e) => (
      e.moveTo(t - r * 0.4, i - r * 0.05),
      e.bezierCurveTo(
        t - r * 0.9,
        i + r * 0.12,
        d + r * 0.5,
        i + r * 0.06,
        d + r * 0.1,
        f,
      )
    ),
  ),
    (e.fillStyle = `#fff`),
    e.beginPath(),
    e.roundRect(l - r * 0.17, u - r * 0.17, r * 0.34, r * 0.34, r * 0.07),
    e.fill(),
    J(e, l - r * 0.05, u, r * 0.025, r * 0.055, `#8a86b8`),
    J(e, l + r * 0.05, u, r * 0.025, r * 0.055, `#8a86b8`),
    (e.fillStyle = `#5b5690`),
    e.beginPath(),
    e.roundRect(d - r * 0.09, f - r * 0.1, r * 0.22, r * 0.2, r * 0.05),
    e.fill(),
    J(e, t - r * 0.1, i + r * 0.05, r * 0.62, r * 0.1, `rgba(40,20,70,.18)`),
    g_(
      e,
      `#e9e6ff`,
      r * 0.15,
      (e) => (
        e.moveTo(t - r * 0.12, n + r * 0.1),
        e.lineTo(t - r * 0.12, i - r * 0.08)
      ),
    ),
    (e.fillStyle = `#fff`),
    e.beginPath(),
    e.ellipse(t - r * 0.12, i - r * 0.02, r * 0.5, r * 0.17, 0, Math.PI, 0),
    e.lineTo(t + r * 0.38, i + r * 0.03),
    e.quadraticCurveTo(t - r * 0.12, i + r * 0.12, t - r * 0.62, i + r * 0.03),
    e.fill(),
    __(e, r * 0.055, a.on ? `#3ddc84` : `#c9c3f3`, t - r * 0.12, i - r * 0.07),
    (e.fillStyle = `#c9c3f3`),
    e.beginPath(),
    e.roundRect(t - r * 0.52, n - r * 0.25, r * 0.5, r * 0.5, r * 0.2),
    e.fill(),
    J(e, t - r * 0.06, n, r * 0.27 * h_, r * 0.27, `#e9e6ff`));
  let p = (r, i, a, o) =>
    g_(e, o, a, (e) => e.ellipse(t + r, n, i * h_, i, 0, 0, m_));
  (p(-r * 0.08, r * 1.12, r * 0.035, `#fff`), e.save(), e.beginPath());
  for (let i = 0; i < 20; i++) {
    let a = (i / 20) * m_;
    (e.moveTo(
      t - r * 0.08 + Math.cos(a) * r * 0.27 * h_,
      n + Math.sin(a) * r * 0.27,
    ),
      e.lineTo(
        t - r * 0.08 + Math.cos(a) * r * 1.12 * h_,
        n + Math.sin(a) * r * 1.12,
      ));
  }
  ((e.strokeStyle = `rgba(255,255,255,.55)`),
    (e.lineWidth = r * 0.014),
    e.stroke(),
    e.restore(),
    g_(
      e,
      `#8a86b8`,
      r * 0.11,
      (e) => (e.moveTo(t - r * 0.05, n), e.lineTo(t + r * 0.1, n)),
    ),
    e.save(),
    e.translate(t + r * 0.06, n),
    e.scale(h_, 1),
    t1(e, a.what, a.what === `blades` ? r : r * 0.8, o, a.blur, s),
    e.translate(r * 0.05, 0),
    e.rotate(o),
    __(e, r * 0.15, `#fff`),
    (e.fillStyle = `#8f6ff0`));
  for (let t of [0, Math.PI])
    (e.beginPath(),
      e.moveTo(0, 0),
      e.arc(0, 0, r * 0.15, t, t + Math.PI / 2),
      e.fill());
  if ((e.restore(), a.cover)) {
    (e.save(),
      (e.globalAlpha *= a.cover),
      p(r * 0.14, r * 1.12, r * 0.04, `#fff`),
      p(r * 0.14, r * 0.72, r * 0.014, `rgba(255,255,255,.7)`),
      p(r * 0.14, r * 0.42, r * 0.014, `rgba(255,255,255,.7)`),
      (e.strokeStyle = `rgba(255,255,255,.7)`),
      (e.lineWidth = r * 0.014),
      e.beginPath());
    for (let i = 0; i < 24; i++) {
      let a = (i / 24) * m_;
      (e.moveTo(
        t + r * 0.14 + Math.cos(a) * r * 0.17 * h_,
        n + Math.sin(a) * r * 0.17,
      ),
        e.lineTo(
          t + r * 0.14 + Math.cos(a) * r * 1.12 * h_,
          n + Math.sin(a) * r * 1.12,
        ));
    }
    (e.stroke(),
      J(e, t + r * 0.14, n, r * 0.17 * h_, r * 0.17, `#ffd23f`),
      e.restore());
  }
}

function r1(e, t, n, r, i, a, o = `awake`) {
  let s = `#f2b66d`,
    c = `#b9713c`;
  (e.save(), e.translate(t, n), e.scale(r, r));
  let l = (e) => Math.sin(a * (7 + i * 9) + e) * i;
  (J(e, 0.03, 0, 0.34, 0.05, `rgba(40,20,70,.18)`),
    g_(
      e,
      s,
      0.08,
      (e) => (
        e.moveTo(0.22, -0.1),
        e.quadraticCurveTo(
          0.4,
          -0.12,
          0.42 + Math.sin(a * 12) * 0.03 * i,
          -0.28 + Math.sin(a * 12) * 0.03 * i,
        )
      ),
    ),
    J(e, 0.06, -0.21, 0.23, 0.23, s),
    J(e, -0.05, -0.18, 0.12, 0.16, `#fff3dc`));
  for (let t of [-0.13, 0.05]) J(e, t, -0.03, 0.085, 0.05, `#fff3dc`);
  (e.translate(-0.02, -0.56 + l(0) * 0.006), e.rotate(i * 0.07));
  let u = (t, n, r) => {
    let a = Math.PI / 2 - i * (1.65 + l(r) * 0.16),
      o = 0.36,
      s = t + Math.cos(a - 0.5 * i) * o * 0.5,
      u = n + Math.sin(a - 0.5 * i) * o * 0.5,
      d = t + Math.cos(a) * o,
      f = n + Math.sin(a) * o + l(r + 1.4) * 0.05;
    (g_(e, c, 0.13, (e) => (e.moveTo(t, n), e.quadraticCurveTo(s, u, d, f))),
      J(e, d, f, 0.085, 0.085, c));
  };
  (u(0.02, -0.17, 2),
    J(e, 0, 0, 0.26, 0.235, s),
    J(e, -0.11, 0.08, 0.15, 0.115, `#fff3dc`),
    i > 0.55 &&
      g_(
        e,
        `#ff6b9a`,
        0.06,
        (e) => (
          e.moveTo(-0.06, 0.15),
          e.quadraticCurveTo(0, 0.19, 0.07 + l(3) * 0.02, 0.17 + l(4) * 0.02)
        ),
      ),
    lf(e, -0.09, -0.03, 0.105, o, a),
    J(e, -0.115, 0.015, 0.045, 0.034, `#4a2c1a`));
  for (let t of [-0.03, 0, 0.03])
    g_(
      e,
      c,
      0.03,
      (e) => (
        e.moveTo(t, -0.21),
        e.quadraticCurveTo(
          t + i * 0.05,
          -0.29,
          t + i * 0.15 + l(t * 40) * 0.02,
          -0.31 + i * 0.05,
        )
      ),
    );
  (u(0.15, -0.14, 0), e.restore());
}

function i1(e, t, n, r, i, a) {
  let o = e.createLinearGradient(0, 0, 0, r);
  (o.addColorStop(0, `#48b6b8`),
    o.addColorStop(1, `#a9e4d3`),
    (e.fillStyle = o),
    e.fillRect(0, 0, t, r));
  let s = Math.min(t, r * 1.3),
    c = t - s * 0.31,
    l = r * 0.27,
    u = s * 0.27,
    d = r * 0.42;
  ((e.fillStyle = `#fff`),
    e.beginPath(),
    e.roundRect(c - 9, l - 9, u + 18, d + 18, 14),
    e.fill(),
    (e.fillStyle = `#8fdcff`),
    e.fillRect(c, l, u, d),
    __(e, u * 0.17, `#ffd23f`, c + u * 0.36, l + d * 0.27),
    J(e, c + u * 0.7, l + d * 0.5, u * 0.2, u * 0.09, `#fff`),
    e.save(),
    e.beginPath(),
    e.rect(c, l, u, d),
    e.clip(),
    J(e, c + u * 0.35, l + d * 1.08, u * 0.7, d * 0.26, `#6fd08c`),
    e.restore(),
    (e.fillStyle = `#fff`),
    e.fillRect(c + u / 2 - 3, l, 6, d),
    g_(
      e,
      `#c98a4e`,
      8,
      (e) => (e.moveTo(c - 26, l - 18), e.lineTo(c + u + 26, l - 18)),
    ));
  for (let t of [0, 1]) {
    let n = t ? c + u * 0.8 : c - 20,
      r = u * 0.2 + 20,
      o = (e) =>
        e * e * i * (u * 0.42 + Math.sin(a * 5 + e * 4 + t) * u * 0.09);
    ((e.fillStyle = `#ffe9a8`), e.beginPath(), e.moveTo(n, l - 18));
    for (let t = 0; t <= 1.001; t += 0.1)
      e.lineTo(n + o(t), l - 18 + (d + 40) * t * (1 - i * 0.1 * t));
    for (let t = 1; t >= -0.001; t -= 0.1)
      e.lineTo(n + r + o(t), l - 18 + (d + 40) * t * (1 - i * 0.1 * t));
    e.fill();
  }
  let f = e.createLinearGradient(0, r, 0, n);
  (f.addColorStop(0, `#eebc80`),
    f.addColorStop(1, `#c98a52`),
    (e.fillStyle = f),
    e.fillRect(0, r, t, n - r),
    (e.fillStyle = `#fff`),
    e.fillRect(0, r - 10, t, 10));
}

function a1(e, t, n, r, i, a, o) {
  if (!(a < 0.03)) {
    e.save();
    for (let s = 0; s < 8; s++) {
      let c = (o * (0.7 + a * 0.7) + s * 0.29) % 1,
        l = t + (n - t) * c,
        u = r + (((s * 0.37) % 1) - 0.5) * i * 1.5;
      ((e.globalAlpha = a * Math.sin(c * Math.PI) * 0.8),
        g_(
          e,
          `#fff`,
          4,
          (e) => (
            e.moveTo(l, u),
            e.quadraticCurveTo(l + i * 0.14, u - 8, l + i * 0.28, u),
            e.quadraticCurveTo(l + i * 0.4, u + 7, l + i * 0.5, u)
          ),
        ));
    }
    e.restore();
  }
}

function o1(e, t, n = 72) {
  let r = t - n,
    i = Math.min(e * 0.27, r * 0.29),
    a = n + r * (e < t ? 0.76 : 0.8),
    o = Math.min(e, r * 1.75),
    s = e / 2 - o * 0.2;
  return {
    r: i,
    floor: a,
    x: s,
    y: a - i * 1.62,
    socket: [Math.max(26, s - i * 1.38), a - i * 0.42],
    pup: Math.min(i * 1.75, e * 0.4),
    px: e / 2 + o * 0.29,
  };
}

var s1 = class {
  a = 0;
  v = 0;
  tick(e, t) {
    ((this.v += (e - this.v) * Math.min(1, t * (e > this.v ? 1.8 : 0.9))),
      e === 0 && this.v < 0.05 && (this.v = 0),
      (this.a += this.v * t));
  }
  get blur() {
    return Math.max(0, Math.min(1, (this.v - 4) / 8));
  }
};

var c1 = [0, 6, 9, 14];

var l1 = Math.PI * 2;

var u1 = (e) => (e * l1) / 6;

var d1 = (e) => Math.atan2(Math.sin(e), Math.cos(e));

function f1(e, t, n) {
  let r = e.createLinearGradient(0, 0, 0, n);
  (r.addColorStop(0, `#2a2470`),
    r.addColorStop(1, `#4a3a9c`),
    (e.fillStyle = r),
    e.fillRect(0, 0, t, n));
}

function p1(e, t, n, r, i) {
  let { a, t: o, lit: s } = i;
  (e.save(),
    e.translate(t, n),
    e.save(),
    (e.globalAlpha *= 0.42),
    e1(e, r, a, i.blur ?? 0, `#8fdcff`),
    e.restore(),
    (e.strokeStyle = `#7d78b8`),
    (e.lineWidth = r * 0.07),
    e.beginPath(),
    e.arc(0, 0, r * 0.74, 0, l1),
    e.stroke());
  for (let t = 0; t < 6; t++) {
    let n = s[t];
    if ((e.save(), e.rotate(u1(t)), n > 0.02)) {
      let t = e.createRadialGradient(r * 0.56, 0, 0, r * 0.56, 0, r * 0.34);
      (t.addColorStop(0, `rgba(255,214,80,${0.75 * n})`),
        t.addColorStop(1, `rgba(255,214,80,0)`),
        (e.fillStyle = t),
        e.fillRect(r * 0.2, -r * 0.36, r * 0.72, r * 0.72));
    }
    (i.want === t &&
      ((e.strokeStyle = `rgba(255,255,255,${0.55 + Math.sin(o * 6) * 0.35})`),
      (e.lineWidth = r * 0.025),
      e.beginPath(),
      e.arc(r * 0.57, 0, r * (0.215 + Math.sin(o * 6) * 0.012), 0, l1),
      e.stroke()),
      (e.fillStyle = `#a5a0d6`),
      e.beginPath(),
      e.roundRect(r * 0.42, -r * 0.085, r * 0.32, r * 0.17, r * 0.02),
      e.fill(),
      e.beginPath(),
      e.roundRect(r * 0.42, -r * 0.15, r * 0.05, r * 0.3, r * 0.02),
      e.fill());
    for (let t = 0; t < 5; t++)
      ((e.fillStyle =
        n > 0.5
          ? t % 2
            ? `#ffc53d`
            : `#ffe07a`
          : t % 2
            ? `#c9763a`
            : `#e0935a`),
        e.beginPath(),
        e.roundRect(
          r * (0.478 + t * 0.043),
          -r * 0.14,
          r * 0.042,
          r * 0.28,
          r * 0.02,
        ),
        e.fill());
    (e.translate(r * 0.585, 0),
      e.rotate(-u1(t)),
      lf(e, 0, -r * 0.012, r * 0.047, n > 0.5 ? `happy` : `sleep`, o),
      e.restore());
    let c = (i.pull?.[t] ?? 0) * n;
    if (c > 0.04) {
      let n =
          i.iron === `bar`
            ? a + Math.PI * Math.round((u1(t) - a) / Math.PI)
            : u1(t),
        s = r * (i.iron === `bar` ? 0.35 : 0.3),
        l = u1(t);
      (e.save(),
        (e.strokeStyle = `#ff8fc0`),
        (e.lineCap = `round`),
        (e.lineWidth = r * 0.018),
        e.setLineDash([r * 0.035, r * 0.04]),
        (e.lineDashOffset = -o * r * 0.35),
        (e.globalAlpha *= Math.min(1, c * 1.4)));
      for (let t of [-1, 0, 1]) {
        (e.beginPath(),
          e.moveTo(
            Math.cos(l + t * 0.24) * r * 0.415,
            Math.sin(l + t * 0.24) * r * 0.415,
          ));
        let i = l + d1(n - l) * 0.6 + t * 0.14;
        (e.quadraticCurveTo(
          Math.cos(i) * r * 0.4,
          Math.sin(i) * r * 0.4,
          Math.cos(n + t * 0.09) * s,
          Math.sin(n + t * 0.09) * s,
        ),
          e.stroke());
      }
      e.restore();
    }
  }
  if ((e.save(), e.rotate(a), i.iron === `bar`))
    ((e.fillStyle = `#dfe4f5`),
      e.beginPath(),
      e.roundRect(-r * 0.37, -r * 0.08, r * 0.74, r * 0.16, r * 0.05),
      e.fill(),
      (e.fillStyle = `#b4bbd8`),
      e.beginPath(),
      e.roundRect(-r * 0.37, r * 0.035, r * 0.74, r * 0.045, r * 0.02),
      e.fill(),
      J(e, r * 0.35, 0, r * 0.055, r * 0.09, `#ff6b9a`),
      J(e, -r * 0.35, 0, r * 0.055, r * 0.09, `#4cc9f0`));
  else {
    J(e, 0, 0, r * 0.34, r * 0.34, `#b4bbd8`);
    for (let t = 0; t < 10; t++)
      (e.save(),
        e.rotate((t / 10) * l1),
        (e.fillStyle = t ? `#eef1fb` : `#ff6b9a`),
        e.beginPath(),
        e.roundRect(r * 0.24, -r * 0.045, r * 0.09, r * 0.09, r * 0.025),
        e.fill(),
        e.restore());
  }
  (e.restore(),
    J(e, 0, 0, r * 0.2, r * 0.2, `#f4f6ff`),
    lf(e, 0, -r * 0.025, r * 0.066, i.mood, o),
    e.restore());
}

function m1(e) {
  let t = new s1(),
    n = [, , , , , ,].fill(0),
    r = !1,
    i = !1,
    a = 0,
    o = 0,
    s = { x: 0, y: 0, vx: 0, vy: 0, a: 0, off: !1 },
    c = X(),
    l = df(e, (e, l) => {
      let { g: u, w: d, h: f, sh: p, t: m } = e,
        h = o1(d, p),
        g = d < p;
      ((o += ((r ? 12.5 : 0) - o) * Math.min(1, l * 3)),
        (a += o * l),
        t.tick(r ? 11.5 : 0, l));
      for (let e = 0; e < 6; e++)
        n[e] +=
          ((r ? Math.max(0, Math.cos(a - u1(e))) : 0) - n[e]) *
          Math.min(1, l * 14);
      let _ = Math.min(1, t.v / 10.5);
      (_ > 0.93 && c.done(), i1(u, d, f, h.floor, _, m));
      let v = h.floor + h.r * 0.18;
      r1(u, h.px, v, h.pup, _, m, _ > 0.4 ? `happy` : `awake`);
      let y = h.pup;
      (!s.off &&
        _ > 0.72 &&
        ((s = {
          x: h.px + y * 0.02,
          y: v - y * 0.8,
          vx: y * 0.9,
          vy: -y * 0.9,
          a: 0.1,
          off: !0,
        }),
        W.whoosh()),
        s.off &&
          ((s.vy += y * 0.5 * l),
          (s.x += s.vx * l),
          (s.y += s.vy * l),
          (s.a += l * 3)),
        u.save(),
        s.off ? u.translate(s.x, s.y) : u.translate(h.px + y * 0, v - y * 0.76),
        u.rotate(s.off ? s.a : _ * 0.2),
        (u.fillStyle = `#ff6b9a`),
        u.beginPath(),
        u.moveTo(-y * 0.13, 0),
        u.lineTo(0, -y * 0.3),
        u.lineTo(y * 0.13, 0),
        u.quadraticCurveTo(0, y * 0.05, -y * 0.13, 0),
        u.fill(),
        (u.fillStyle = `#ffd23f`));
      for (let [e, t, n] of [
        [0, -0.3, 0.045],
        [-0.03, -0.06, 0.025],
        [0.04, -0.14, 0.022],
      ])
        (u.beginPath(), u.arc(e * y, t * y, n * y, 0, 7), u.fill());
      (u.restore(),
        n1(u, h.x, h.y, h.r, h.floor, {
          what: `blades`,
          a: t.a,
          blur: t.blur,
          cover: 1,
          socket: h.socket,
          on: r,
          t: m,
        }),
        a1(u, h.x + h.r * 0.8, h.px + h.r * 0.5, h.y + h.r * 0.3, h.r, _, m));
      let b = Math.min(h.r * (g ? 0.86 : 0.8), 190);
      (u.save(),
        u.beginPath(),
        u.arc(h.x, h.y, b, 0, 7),
        u.save(),
        u.clip(),
        f1(u, d, f),
        p1(u, h.x, h.y, b * 1.28, {
          lit: n,
          iron: `wheel`,
          a: t.a,
          mood: t.v > 5 ? `happy` : t.v > 0.4 ? `wow` : `sleep`,
          pull: n,
          blur: t.blur,
          t: m,
        }),
        u.restore(),
        (u.strokeStyle = `#ffd23f`),
        (u.lineWidth = Math.max(6, b * 0.07)),
        u.stroke(),
        u.restore(),
        i &&
          !r &&
          t.v < 0.1 &&
          pf(
            e,
            [h.x + b * 0.4, h.y + b * 0.9],
            [h.x + b * 0.3, h.y + b * 0.55],
            Y(0, 1, 1),
          ));
    });
  return (
    ff(l, {
      down: (e) => {
        let t = o1(l.w, l.sh);
        !i ||
          Math.hypot(e.x - t.x, e.y - t.y) > t.r * 1.5 ||
          ((r = !r), W.beep(), r && (W.magnet(0), W.breeze()));
      },
    }),
    {
      async switchOn() {
        ((i = !0), await c.wait, await e.scope.wait(1200));
      },
    }
  );
}

var h1 = 3;

function g1(e) {
  let t = [, , , , , ,].fill(0),
    n = [, , , , , ,].fill(0),
    r = -1,
    i = u1(5) - 0.98,
    a = 0,
    o = `wait`,
    s = 0,
    c = 0,
    l = 0,
    u = -1,
    d = 1,
    f = 0,
    p = 0,
    m = 0,
    h = X(),
    g = X(),
    _ = { x: 0, y: 0, R: 1 },
    v = df(e, (e, f) => {
      let { g: h, w: v, h: b, sh: x, t: S } = e,
        C = v < x,
        w = C ? 128 : 80,
        T = Math.min(v * 0.45, (x - w - 14) / 2);
      ((_ = { x: v / 2, y: w + T + (C ? 0 : 2), R: T }),
        (p += f),
        o === `laps` &&
          u >= 0 &&
          u !== r &&
          Math.abs(Math.sin(u1(r) - i)) < 0.34 &&
          y((r + d + 6) % 6));
      for (let e = 0; e < 4; e++) {
        let e = f / 4;
        if (r >= 0) {
          let t = u1(r) - i;
          a +=
            (120 * Math.sin(2 * t) + (Math.abs(Math.cos(t)) < 0.03 ? 6 : 0)) *
            e;
        }
        ((a *= Math.exp(-(r >= 0 ? 4.5 : 1.2) * e)), (i += a * e));
      }
      for (let e = 0; e < 6; e++)
        ((t[e] += (+(e === r) - t[e]) * Math.min(1, f * 16)),
          (n[e] = 0.55 + Math.abs(Math.sin(u1(e) - i)) * 0.45));
      let E = Math.abs(i - s) / (Math.PI * 2 * h1);
      (o === `laps` &&
        (c = Math.max(c, E)) >= 1 &&
        ((o = `wait`), W.win(), g.done()),
        (m += (Math.min(1, Math.abs(a) / 9) - m) * Math.min(1, f * 1.6)),
        f1(h, v, b));
      let D = Math.min(T * 0.62, C ? v * 0.26 : v);
      if (
        (r1(
          h,
          C ? v - D * 0.55 : Math.min(v - D * 0.6, _.x + T * 1.38),
          C ? x - 6 : x - 12,
          D,
          m,
          S,
          m > 0.4 ? `happy` : `awake`,
        ),
        o === `laps` || c >= 1)
      ) {
        ((h.lineCap = `round`), (h.lineWidth = T * 0.035));
        for (let [e, t] of [
          [1, `rgba(255,255,255,.16)`],
          [c, `#ffd23f`],
        ])
          ((h.strokeStyle = t),
            h.beginPath(),
            h.arc(
              _.x,
              _.y,
              T * 1.01,
              -Math.PI / 2,
              -Math.PI / 2 + Math.max(0.001, Math.min(1, e)) * Math.PI * 2,
            ),
            h.stroke());
      }
      let O = r < 0 ? 5 : (r + (a < -1 ? 5 : 1)) % 6,
        k =
          o === `one` && r < 0
            ? 5
            : o === `laps` && (l < 7 || p > 2.5)
              ? O
              : void 0;
      if (
        (p1(h, _.x, _.y, T, {
          lit: t,
          iron: `bar`,
          a: i,
          mood: Math.abs(a) > 5 ? `happy` : Math.abs(a) > 1 ? `wow` : `awake`,
          pull: n,
          blur: 0,
          want: k,
          t: S,
        }),
        k !== void 0 && (o === `one` || (l < 2 && p > 0.7) || p > 2.5))
      ) {
        let t = u1(k),
          n = [_.x + Math.cos(t) * T * 0.6, _.y + Math.sin(t) * T * 0.6];
        pf(e, [n[0] + 14, n[1] + 26], n);
      }
    }),
    y = (e) => {
      ((r = e),
        (p = 0),
        W.magnet(Math.min(1, l / 18)),
        o === `laps` && W.note(Math.floor(l / 2) % 10),
        l++);
    },
    b = (t, n, i) => {
      let a = t - _.x,
        s = n - _.y,
        c = Math.hypot(a, s) / _.R;
      if (o === `wait` || c < (i ? 0.3 : 0.22) || c > 1.15) return;
      let l = Math.atan2(s, a),
        p = 0;
      for (let e = 1; e < 6; e++)
        Math.abs(d1(u1(e) - l)) < Math.abs(d1(u1(p) - l)) && (p = e);
      if (o === `one`)
        return r >= 0 || p !== 5
          ? void 0
          : (e.scope.wait(2300).then(h.done), y(p));
      if (i) {
        let e = d1(l - f);
        (Math.abs(e) > 0.02 && (d = Math.sign(e)), (u = p));
      } else p !== r && y(p);
      f = l;
    };
  return (
    ff(v, {
      down: (e) => b(e.x, e.y, !1),
      move: (e) => b(e.x, e.y, !0),
      up: () => (u = -1),
    }),
    {
      async one() {
        ((o = `one`), await h.wait, (o = `wait`));
      },
      async laps() {
        (e.stage.querySelector(`.predict-tag`)?.remove(),
          (o = `laps`),
          (s = i),
          (l = 0),
          (p = 0),
          await g.wait,
          await e.scope.wait(600));
      },
    }
  );
}

var _1 = [`pizza`, `lolly`, `flower`, `blades`];

function e0(e) {
  let t = new s1(),
    n = [],
    r = `blades`,
    i = 1,
    a = 1,
    o = !0,
    s = 0,
    c = `wait`,
    l = null,
    u = [0, 0],
    d = null,
    f = 0,
    p = !1,
    m = !1,
    h = !1,
    g = 0,
    _ = new Set(),
    v = X(),
    y = X();
  t.v = 9;
  let b = () => {
      let e = _1.filter((e) => e !== `blades` || p),
        { w: t, sh: n } = x,
        r = o1(t, n),
        i = Math.min(150, (t - 24) / e.length),
        a = Math.min(i * 0.42, (n - r.floor) * 0.34, 54);
      return {
        r: a,
        at: e.map((r, o) => ({
          x: r,
          p: [t / 2 + (o - (e.length - 1) / 2) * i, n - a - 3],
        })),
      };
    },
    x = df(e, (e, _) => {
      let { g: v, w: y, h: x, sh: S, t: C } = e,
        w = o1(y, S),
        T = o && !l;
      if (
        (t.tick(T ? (r === `blades` ? 13 : 9) : 0, l ? _ * 5 : _),
        !T && t.v < 1.2 && (t.v *= 0.95),
        (s +=
          ((r === `blades` ? Math.min(1, t.v / 12) : 0) - s) *
          Math.min(1, _ * 4)),
        i1(v, y, x, w.floor, s, C),
        r1(
          v,
          w.px,
          w.floor + w.r * 0.12,
          w.pup,
          s,
          C,
          s > 0.35
            ? `happy`
            : r !== `none` && r !== `blades` && t.v > 3
              ? `wow`
              : `awake`,
        ),
        n1(v, w.x, w.y, w.r, w.floor, {
          what: r,
          a: t.a,
          blur: r === `blades` ? t.blur : 0,
          cover: a,
          plug: i,
          socket: w.socket,
          on: o,
          t: C,
        }),
        a1(v, w.x + w.r * 0.8, w.px + w.r * 0.5, w.y + w.r * 0.3, w.r, s, C),
        !h && t.v > 6.5 && (r === `pizza` || r === `flower`))
      ) {
        ((h = !0), W.pop());
        for (let e = 0; e < 12; e++) {
          let i = e * 0.52 + t.a;
          n.push({
            x: w.x + Math.cos(i) * w.r * 0.5,
            y: w.y + Math.sin(i) * w.r * 0.7,
            vx: -Math.sin(i) * 330,
            vy: Math.cos(i) * 330 - 120,
            r: w.r * 0.07,
            col: r === `pizza` ? (e % 3 ? `#e8503f` : `#5fae4c`) : `#ffc21f`,
          });
        }
      }
      for (let e of n)
        ((e.vy += 620 * _),
          (e.x += e.vx * _),
          (e.y += e.vy * _),
          (v.fillStyle = e.col),
          v.beginPath(),
          v.arc(e.x, e.y, e.r, 0, 7),
          v.fill());
      for (; n.length && n[0].y > x + 40; ) n.shift();
      if (d) {
        d.p = Math.min(1, d.p + _ * 1.7);
        let e = d.p;
        (v.save(),
          (v.globalAlpha = 1 - Y(0.7, 1, e)),
          v.translate(d.from[0] + e * w.r * 0.5, hf(d.from[1], w.floor, e * e)),
          v.scale(1, 1 - 0.5 * e),
          t1(v, `blades`, w.r * hf(1, 0.6, e), e * 3, 0, C),
          v.restore(),
          e >= 1 && (d = null));
      }
      if (c === `toys`) {
        f = Math.min(1, f + _ * 2.2);
        let t = b();
        (t.at.forEach(({ x: e, p: n }, i) => {
          if (e === r || e === l) return;
          let a = Y(i * 0.12, 0.6 + i * 0.12, f);
          (v.save(),
            v.translate(n[0], n[1] - Math.abs(Math.sin(C * 2.4 + i)) * 5),
            v.scale(a, a),
            (v.fillStyle = `rgba(255,255,255,.9)`),
            v.beginPath(),
            v.arc(0, 0, t.r * 1.12, 0, 7),
            v.fill(),
            t1(v, e, t.r * 0.92, e === `blades` ? 0.3 : 0, 0, C),
            v.restore());
        }),
          !l &&
            (!m || (p && r !== `blades`)) &&
            f === 1 &&
            pf(e, t.at[p ? t.at.length - 1 : 0].p, [w.x, w.y]));
      }
      if (
        (c === `off` &&
          !l &&
          pf(e, [w.x, w.y], [w.x + w.r * 1.7, w.y + w.r * 0.3]),
        l)
      ) {
        ((g += _), v.save(), v.translate(...u));
        let e = Math.hypot(u[0] - w.x, u[1] - w.y) < w.r;
        (v.scale(e ? h_ : 0.9, 1),
          t1(
            v,
            l,
            w.r * (l === `blades` ? 1 : 0.8),
            0.2 + Math.sin(g * 9) * 0.06,
            0,
            C,
          ),
          v.restore());
      }
    }),
    S = (e) => {
      ((r = e),
        (h = !1),
        (m = !0),
        W.pop(),
        W.whirl(),
        e === `blades` && W.breeze(),
        _.add(e),
        y.done(),
        (y = X()));
    },
    C = (e) => {
      ((l = null),
        (r = `none`),
        (c = `wait`),
        (d = { from: e, p: 0 }),
        W.plop(),
        v.done());
    };
  return (
    ff(x, {
      down: (e) => {
        let t = o1(x.w, x.sh);
        if (
          c === `off` &&
          Math.hypot((e.x - t.x) / 0.68, e.y - t.y) < t.r * 1.15
        )
          ((l = `blades`), (r = `none`), (u = [t.x, t.y]), W.squeak());
        else if (c === `toys`) {
          let t = b(),
            n = t.at.find(
              ({ x: n, p: i }) =>
                n !== r && Math.hypot(e.x - i[0], e.y - i[1]) < t.r * 1.3,
            );
          if (!n) return;
          ((l = n.x), (u = [e.x, e.y]), W.squeak());
        }
      },
      move: (e) => {
        l && (u = [u[0] + e.dx, u[1] + e.dy]);
      },
      up: (e) => {
        if (!l) return;
        let t = o1(x.w, x.sh),
          n = Math.hypot(u[0] - t.x, u[1] - t.y);
        if (c === `off`)
          return n > t.r * 0.55 || e.far < 12
            ? C(u)
            : ((r = `blades`), (l = null), W.boing());
        let i = l;
        ((l = null), n < t.r * 1.3 || e.far < 12 ? S(i) : W.plop());
      },
    }),
    {
      async unplug() {
        ((o = !1),
          W.pop(),
          await e.scope.tween(500, (e) => (i = 1 - Y(0, 1, e))),
          await e.scope.tween(1500, (e) => (a = 1 - Y(0.5, 1, e))),
          (t.v = 0));
      },
      async pullOff() {
        ((c = `off`), await v.wait, await e.scope.wait(700));
      },
      async plugIn() {
        (await e.scope.tween(500, (e) => (i = Y(0, 1, e))),
          W.beep(),
          (o = !0),
          await e.scope.wait(1700));
      },
      async toys(t) {
        for (
          e.stage.querySelector(`.predict-tag`)?.remove(), c = `toys`;
          _.size < 2;

        )
          (await y.wait, t(_.size), await e.scope.wait(2300));
      },
      async back() {
        for (p = !0, W.sparkle(); r !== `blades`; ) await y.wait;
        ((c = `wait`),
          await e.scope.tween(700, (e) => (a = e)),
          await e.scope.wait(1500));
      },
    }
  );
}

var t0 = Math.PI * 2;

var n0 = [1, 0, 5, 4, 3, 2];

function r0() {
  let e = [],
    t = (t, n) => {
      let [r, i] = e[e.length - 1] ?? [t, n],
        a = Math.max(1, Math.ceil(Math.hypot(t - r, n - i) / 0.03));
      for (let o = 1; o <= a; o++)
        e.push([r + ((t - r) * o) / a, i + ((n - i) * o) / a]);
    },
    n = (e, n) => t(Math.cos(e) * n, Math.sin(e) * n),
    r = (e, t, r) => {
      let i = Math.ceil(Math.abs(t - e) / 0.05);
      for (let a = 0; a <= i; a++) n(e + ((t - e) * a) / i, r);
    };
  (t(0.94, 1.14), t(0.88, 1.3), t(0.76, 1.4), t(0.14, 1.4), t(0.05, 1.32));
  let i = t0 / 4 - 0.06;
  n(i, 0.86);
  let a = [];
  for (let t of n0) {
    let o = u1(t);
    for (; o > i; ) o -= t0;
    (r(i, o + 0.27, 0.86),
      n(o + 0.32, 0.5),
      a.push(e.length + 3),
      n(o - 0.32, 0.5),
      n(o - 0.27, 0.86),
      (i = o - 0.27));
  }
  return (
    r(i, t0 / 4 + 0.06 - t0, 0.86),
    t(-0.05, 1.36),
    t(0.1, 1.48),
    t(0.8, 1.48),
    t(0.96, 1.36),
    t(1.02, 1.14),
    { pts: e, marks: a }
  );
}

function i0(e) {
  let { pts: t, marks: n } = r0(),
    r = [, , , , , ,].fill(0),
    i = [, , , , , ,].fill(0),
    a = 0,
    o = 0,
    s = !1,
    c = !1,
    l = !1,
    u = 0,
    d = 0.3,
    f = 0,
    p = !1,
    m = 0,
    h = 0,
    g = X(),
    _ = { x: 0, y: 0, R: 1 },
    v = df(e, (e, v) => {
      let { g: y, w: b, h: x, sh: S, t: C } = e,
        w = b < S ? 132 : 76,
        T = S - w - 8,
        E = Math.min(b * 0.455, T / 2.52);
      _ = { x: b / 2 - E * 0.02, y: w + E, R: E };
      let { x: D, y: O } = _;
      if ((f1(y, b, x), s || c)) {
        let e = v * (c ? 150 : 85);
        for (
          a = Math.min(t.length - 1, a + Math.min(e, Math.max(0, o - a)));
          u < n.length && a >= n[u];

        )
          ((i[n0[u]] = 1), W.magnet(u / 6), W.note(u), u++);
        (s && u === n.length && ((s = !1), (c = !0), (o = t.length - 1)),
          c && a >= t.length - 1 && ((c = !1), g.done()));
      }
      ((f += ((p ? 11 : 0) - f) * Math.min(1, v * 0.9)),
        (d += f * v),
        p && (h += v * 7));
      for (let e = 0; e < 6; e++) {
        let t = p ? Math.max(0, Math.cos(h - u1(e))) : i[e];
        r[e] += (t - r[e]) * Math.min(1, v * 10);
      }
      ((y.fillStyle = `#6a60b8`),
        y.beginPath(),
        y.roundRect(D - E * 0.13, O + E * 0.78, E * 0.26, E * 0.6, E * 0.04),
        y.fill(),
        y.beginPath(),
        y.ellipse(D, O + E * 1.4, E * 0.5, E * 0.14, 0, Math.PI, 0),
        y.fill(),
        p1(y, D, O, E, {
          lit: r,
          iron: `wheel`,
          a: d,
          mood: p ? (f > 6 ? `happy` : `wow`) : u > 5 ? `wow` : `awake`,
          pull: p ? r : void 0,
          blur: Math.max(0, (f - 4) / 7),
          t: C,
        }));
      let k = (e, n, r, i) => {
        ((y.strokeStyle = r),
          (y.lineWidth = i),
          (y.lineCap = y.lineJoin = `round`),
          y.beginPath());
        for (let r = Math.floor(e); r <= n; r++)
          y.lineTo(D + t[r][0] * E, O + t[r][1] * E);
        y.stroke();
      };
      if (
        (k(0, t.length - 1, `#1c1750`, E * 0.062),
        k(0, t.length - 1, `#e0935a`, E * 0.036),
        a > 0 && k(0, a, `#ffd23f`, E * 0.042),
        (y.fillStyle = `#fff`),
        y.beginPath(),
        y.roundRect(D + E * 0.86, O + E * 0.92, E * 0.24, E * 0.26, E * 0.05),
        y.fill(),
        J(y, D + E * 0.94, O + E * 1.05, E * 0.018, E * 0.04, `#5b5690`),
        J(y, D + E * 1.02, O + E * 1.05, E * 0.018, E * 0.04, `#5b5690`),
        m > 0 &&
          ((y.strokeStyle = `rgba(255,255,255,${m * (0.6 + Math.sin(C * 6) * 0.3)})`),
          (y.lineWidth = 5),
          y.setLineDash([12, 10]),
          y.beginPath(),
          y.arc(D, O, E * 0.39, 0, 7),
          y.stroke(),
          y.setLineDash([])),
        !p)
      ) {
        let n = t[Math.floor(a)],
          r = D + n[0] * E,
          i = O + n[1] * E,
          o = Math.max(17, E * 0.085);
        (y.save(), y.translate(r, i));
        let c = y.createRadialGradient(0, 0, 0, 0, 0, o * 2.6);
        (c.addColorStop(0, `rgba(255,230,110,.9)`),
          c.addColorStop(1, `rgba(255,230,110,0)`),
          (y.fillStyle = c),
          y.fillRect(-o * 3, -o * 3, o * 6, o * 6),
          (y.fillStyle = `#ffe14d`),
          y.beginPath());
        for (let e = 0; e < 16; e++) {
          let t = o * (e % 2 ? 0.92 : 1.3 + Math.sin(C * 14 + e) * 0.1);
          y.lineTo(
            Math.cos((e / 16) * t0 + C) * t,
            Math.sin((e / 16) * t0 + C) * t,
          );
        }
        if (
          (y.fill(),
          lf(y, 0, -o * 0.1, o * 0.38, `happy`, C),
          y.restore(),
          s && !l)
        ) {
          let n = t[30];
          pf(e, [r, i], [D + n[0] * E, O + n[1] * E]);
        }
      }
    }),
    y = (e, n) => {
      if (!s) return;
      let r = 1 / 0,
        i = o;
      for (let o = Math.floor(a); o < Math.min(t.length, a + 34); o++) {
        let a = Math.hypot(_.x + t[o][0] * _.R - e, _.y + t[o][1] * _.R - n);
        a < r && ((r = a), (i = o));
      }
      r < Math.max(70, _.R * 0.4) &&
        (i > a + 1 && (l = !0), (o = Math.max(a, i)));
    };
  return (
    ff(v, {
      down: (e) => y(e.x, e.y),
      move: (e) => y(e.x, e.y),
      up: (e) => {
        s &&
          e.far < 12 &&
          ((l = !0), (o = Math.min(t.length - 1, a + 30)), W.squeak());
      },
    }),
    {
      async trace() {
        ((s = !0),
          await g.wait,
          W.sparkle(),
          await e.scope.tween(500, (e) => (m = e)));
      },
      async spin() {
        ((m = 0), (p = !0), W.whirl(), await e.scope.wait(2600));
      },
    }
  );
}

var a0 = {
  id: `why-fan-spins`,
  date: `2026-12-29`,
  emoji: `🌀`,
  thumb: u_,
  cover: function (e, t) {
    let n = t === `intro` ? 0 : 1,
      r = new s1();
    n && (r.v = c1[n]);
    let i = df(e, (e, i) => {
      let { g: a, w: o, h: s, sh: c, t: l } = e;
      r.tick(c1[n], i);
      let u = Math.min(1, r.v / 13),
        d = o1(o, c, t === `intro` && o > c ? 150 : 72);
      (i1(a, o, s, d.floor, u, l),
        r1(
          a,
          d.px,
          d.floor + d.r * 0.18,
          d.pup,
          u,
          l,
          u > 0.35 ? `happy` : `awake`,
        ),
        n1(a, d.x, d.y, d.r, d.floor, {
          what: `blades`,
          a: r.a,
          blur: r.blur,
          cover: 1,
          socket: d.socket,
          on: n > 0,
          t: l,
        }),
        a1(a, d.x + d.r * 0.8, d.px + d.r * 0.5, d.y + d.r * 0.3, d.r, u, l));
    });
    t === `intro` &&
      ff(i, {
        down: () => {
          ((n = (n + 1) % c1.length), W.note(n * 2), n && W.breeze(n / 3));
        },
      });
  },
  guesses: [
    {
      id: `wind`,
      icon: d_,
      correct: !1,
      async play(e) {
        let { owl: t } = e,
          n = e0(e),
          r = [
            { label: B(`wind.choices.stop`), value: `stop` },
            { label: B(`wind.choices.turn`), value: `turn` },
          ],
          i = await G(e, B(`wind.predict`), r),
          a = n.unplug();
        (await t.say(B(`wind.unplug`)),
          await a,
          await t.waitTap(),
          t.say(B(`wind.pull`)),
          await n.pullOff(),
          await t.say(B(`wind.plugIn`)),
          await n.plugIn(),
          await t.say(B(`wind.look`)),
          await q(e, r, `turn`, B(`wind.retry`)),
          await t.talk([K(i, `turn`), ...B(`wind.after`)]),
          await t.waitTap(),
          t.say(B(`wind.toys`)),
          await n.toys(
            (e) => void t.say(B(e < 2 ? `wind.first` : `wind.second`)),
          ),
          await t.waitTap(),
          t.say(B(`wind.back`)),
          await n.back(),
          await t.talk(B(`wind.end`)),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `power`,
      icon: f_,
      correct: !1,
      async play(e) {
        let { owl: t } = e,
          n = i0(e),
          r = [
            { label: B(`power.choices.yes`), value: `yes` },
            { label: B(`power.choices.no`), value: `no` },
          ],
          i = await G(e, B(`power.predict`), r);
        (t.say(B(`power.go`)),
          await n.trace(),
          await t.say(B(`power.look`)),
          await q(
            e,
            [
              { label: B(`power.see.yes`), value: `yes` },
              { label: B(`power.see.no`), value: `no` },
            ],
            `no`,
            B(`power.retry`),
          ),
          await t.talk([K(i, `no`), ...B(`power.after`)]),
          await t.waitTap(),
          t.say(B(`power.spin`)),
          await n.spin(),
          await t.waitTap(),
          await t.talk(B(`power.end`)),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `magnet`,
      icon: p_,
      correct: !0,
      async play(e) {
        let { owl: t } = e,
          n = g1(e),
          r = [
            { label: B(`magnet.choices.turn`), value: `turn` },
            { label: B(`magnet.choices.stop`), value: `stop` },
          ],
          i = await G(e, B(`magnet.predict`), r);
        (t.say(B(`magnet.one`)),
          await n.one(),
          await t.say(B(`magnet.look`)),
          await q(e, r, `stop`, B(`magnet.retry`)),
          await t.talk([K(i, `stop`), ...B(`magnet.after`)]),
          await t.waitTap(),
          t.say(B(`magnet.laps`)),
          await n.laps(),
          await t.talk(B(`magnet.done`)),
          await e.next(B(`magnet.open`)),
          W.whoosh(),
          (e.stage.innerHTML = ``));
        let a = m1(e);
        (t.say(B(`magnet.on`)),
          await a.switchOn(),
          await t.talk(B(`magnet.end`)),
          await e.next(H(`foundIt`)));
      },
    },
  ],
  badge: `🌀`,
};

export { a0 as fanLesson };
