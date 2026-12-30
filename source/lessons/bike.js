// Reorganized from the original local reference build; see source/README.md.
import { owlSvg as ds } from "../components/layout.js";
import {
  Z,
  fillEllipse as J,
  sf,
  cf,
  uf,
  X,
  mountCanvas as df,
  gf,
  ff,
  hf,
  Y,
  pf,
} from "../engine/canvas.js";
import { clamp as F } from "../engine/dom.js";
import { soundEffects as W } from "../audio/effects.js";
import { bikeText as R, uiText as H } from "../locales/index.js";
import {
  predict as G,
  chooseUntilCorrect as q,
  predictionFeedback as K,
} from "../engine/scene.js";

var md = [`#ff6b9a`, `#ffd23f`, `#4cc9f0`];

var hd = (e, t, n, r = !1) => `
  <circle cx="${e}" cy="${t}" r="${n}" fill="#fff" fill-opacity=".45" stroke="#2e2a55" stroke-width="${n * 0.24}"/>
  <g stroke-width="${n * 0.13}" stroke-linecap="round">${md
    .map((r, i) => {
      let a = (i / 3) * Math.PI,
        o = Math.cos(a) * n * 0.78,
        s = Math.sin(a) * n * 0.78;
      return `<path d="M${(e - o).toFixed(1)} ${(t - s).toFixed(1)}L${(e + o).toFixed(1)} ${(t + s).toFixed(1)}" stroke="${r}"/>`;
    })
    .join(
      ``,
    )}${r ? `<animateTransform attributeName="transform" type="rotate" from="0 ${e} ${t}" to="360 ${e} ${t}" dur="2.4s" repeatCount="indefinite"/>` : ``}</g>
  <circle cx="${e}" cy="${t}" r="${n * 0.16}" fill="#fff"/>`;

var gd = (e) => `
  <circle r="20" fill="#ffd23f"/>
  <path d="M-20.500-6C-21-30 21-30 20.500-6Q0-11-20.500-6Z" fill="#8f6ff0"/>
  <g stroke="#ffd23f" stroke-width="2.800" stroke-linecap="round"><path d="M-8-13L-7-19M0-14V-21M8-13L7-19"/></g>
  <ellipse cx="${-7 + e}" cy="0" rx="2.800" ry="3.600" fill="#2e2a55"/><ellipse cx="${7 + e}" cy="0" rx="2.800" ry="3.600" fill="#2e2a55"/>
  <circle cx="${-6 + e}" cy="-1.400" r="1.100" fill="#fff"/><circle cx="${8 + e}" cy="-1.400" r="1.100" fill="#fff"/>
  <ellipse cx="${e * 1.35}" cy="6" rx="5" ry="3.200" fill="#ff8a2b"/>
  <ellipse cx="${-13 + e * 0.7}" cy="6" rx="3" ry="1.900" fill="#ff6e96" opacity=".6"/>`;

var _d = (e, t, n) =>
  `<g transform="translate(${e} ${t}) scale(${n})"><rect x="-4" y="-18" width="8" height="20" rx="3" fill="#b07a45"/><circle cy="-34" r="22" fill="#4fb85c"/><circle cx="-7" cy="-40" r="11" fill="#6fd06f"/></g>`;

var ef = (e, t, n) =>
  `<path d="M${e} ${t}v9" stroke="#3d9e4c" stroke-width="2"/><circle cx="${e}" cy="${t}" r="4.500" fill="${n}"/><circle cx="${e}" cy="${t}" r="1.800" fill="#fff"/>`;

var tf = ds
  .replace(
    `<svg viewBox="0 0 120 132" aria-hidden="true">`,
    `<svg x="22" y="86" width="56" height="62" viewBox="0 0 120 132">`,
  )
  .replaceAll(`owl-eye-`, `bb-th-eye-`);

var nf = `
<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="bb-th-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#54b6f5"/><stop offset="1" stop-color="#d4f1ff"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#bb-th-sky)"/>
  <g fill="#fff"><circle cx="60" cy="36" r="13"/><circle cx="45" cy="41" r="9"/><circle cx="76" cy="41" r="9"/><circle cx="262" cy="28" r="11"/><circle cx="249" cy="33" r="7"/><circle cx="276" cy="32" r="8"/></g>
  <ellipse cx="80" cy="118" rx="120" ry="34" fill="#a9dfae"/><ellipse cx="260" cy="120" rx="130" ry="40" fill="#8fd48f"/>
  <rect y="108" width="320" height="72" fill="#7bd06b"/>
  ${_d(286, 118, 0.9)}${_d(104, 112, 0.6)}${_d(250, 110, 0.5)}
  <path d="M-10 164C30 146 60 172 98 160S140 150 150 153" fill="none" stroke="#c99b5e" stroke-width="7" stroke-linecap="round"/>
  ${tf}
  ${ef(102, 142, `#ff6b9a`)}${ef(284, 146, `#ffd23f`)}${ef(262, 162, `#ff6b9a`)}${ef(16, 142, `#fff3a8`)}
  <ellipse cx="196" cy="156" rx="66" ry="7" fill="#18462a" opacity=".2"/>
  <g transform="rotate(7 196 154)">
    ${hd(154, 128, 25, !0)}${hd(238, 128, 25, !0)}
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M154 128L188 130L176 88ZM178 95L224 86L188 130" stroke="#ff5d7e" stroke-width="6.500"/>
    <path d="M238 128L222 78" stroke="#fff" stroke-width="6"/><path d="M222 76L210 70" stroke="#5b5690" stroke-width="6"/><path d="M166 85H186" stroke="#5b5690" stroke-width="8"/>
    <path d="M184 82L198 108L192 136" stroke="#ff9f2e" stroke-width="6"/><path d="M190 137H203" stroke="#ff9f2e" stroke-width="7"/></g>
    <g transform="translate(178 60) scale(1.450)">${gd(6)}</g>
    <path d="M186 68Q198 78 211 71" fill="none" stroke="#f0b01c" stroke-width="10" stroke-linecap="round"/>
  </g>
</svg>`;

var rf = `<svg viewBox="0 0 80 80" aria-hidden="true">
  ${hd(40, 40, 22)}
  <g fill="none" stroke="#4cc9f0" stroke-width="5" stroke-linecap="round"><path d="M12 28A31 31 0 0 1 44 9"/><path d="M68 52A31 31 0 0 1 36 71"/></g>
  <path d="M43 1L55 10L42 18ZM37 79L25 70L38 62Z" fill="#4cc9f0"/>
</svg>`;

var af = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <rect x="35" y="45" width="10" height="33" rx="5" fill="#2e2a55"/>
  <path d="M18 46Q40 56 62 46" fill="none" stroke="#5b5690" stroke-width="6" stroke-linecap="round"/>
  <g transform="translate(40 32) scale(1.150)">${gd(0)}</g>
</svg>`;

var _f = () => ({
  x: 0,
  z: 0,
  heading: 0,
  lean: 0,
  steer: 0,
  wheel: 0,
  crank: 0,
  spin: 0,
});

var ep = 0.35;

var tp = [-0.52, ep, 0];

var np = [0.55, ep, 0];

var rp = [-0.1, 0.32, 0];

var ip = [-0.27, 0.78, 0];

var ap = [0.36, 0.86, 0];

var Q = [-0.2, 1.13, 0];

var op = 0.33;

function $(e, [t, n, r]) {
  let i = n * Math.cos(e.lean) - r * Math.sin(e.lean),
    a = r * Math.cos(e.lean) + n * Math.sin(e.lean);
  return [
    e.x + t * Math.sin(e.heading) + a * Math.cos(e.heading),
    i,
    e.z + t * Math.cos(e.heading) - a * Math.sin(e.heading),
  ];
}

function sp(e, t) {
  let n = -0.33,
    r = 0.944,
    i = [e[0] - ap[0], e[1] - ap[1], e[2]],
    a = Math.cos(-t),
    o = Math.sin(-t),
    s = (i[0] * n + i[1] * r) * (1 - a);
  return [
    ap[0] + i[0] * a + r * i[2] * o + n * s,
    ap[1] + i[1] * a - n * i[2] * o + r * s,
    i[2] * a + (n * i[1] - r * i[0]) * o,
  ];
}

function cp(e, t, n, r, i) {
  let a = [],
    o = (e) => {
      let i = $(n, r.solo ? [e[0], e[1] - 0.6, e[2]] : e);
      return (i[1] < 0.04 && (i[1] = 0.04), Z(t, i));
    },
    s = (t, n, r, i = 0) => {
      let s = t.map(o);
      a.push({
        d: s.reduce((e, t) => e + t[2], 0) / s.length - i,
        fn: () => {
          ((e.strokeStyle = r),
            (e.lineWidth = n * s[0][3]),
            (e.lineCap = e.lineJoin = `round`),
            e.beginPath());
          for (let t of s) e.lineTo(t[0], t[1]);
          e.stroke();
        },
      });
    };
  {
    let i = { ...n, lean: 0 },
      a = Math.sin(n.lean) * 0.55;
    ((e.fillStyle = `rgba(24,70,40,.22)`), e.beginPath());
    for (let n = 0; n < 24; n++) {
      let o = (n / 24) * Math.PI * 2,
        s = Z(
          t,
          $(i, [
            Math.cos(o) * (r.solo ? 0.35 : 1),
            0,
            a + Math.sin(o) * (0.24 + Math.abs(a) * 0.5),
          ]),
        );
      e.lineTo(s[0], s[1]);
    }
    e.fill();
  }
  let c = (t, r) => {
    let i = (e) => (r ? sp(e, n.steer) : e),
      s = (e, n = 30) =>
        Array.from({ length: n }, (r, a) =>
          o(
            i([
              t[0] + Math.cos((a / n) * 6.283) * e,
              t[1] + Math.sin((a / n) * 6.283) * e,
              0,
            ]),
          ),
        ),
      c = o(i(t)),
      l = s(0.31499999999999995),
      u = s(0.26);
    a.push({
      d: c[2],
      fn: () => {
        let r = F((n.spin - 6) / 14, 0, 1),
          a = (t) => {
            (e.beginPath(),
              t.forEach((t) => e.lineTo(t[0], t[1])),
              e.closePath());
          };
        if (
          (a(u),
          (e.fillStyle = `rgba(255,255,255,${0.16 + r * 0.3})`),
          e.fill(),
          (e.lineCap = `round`),
          [`#ff6b9a`, `#fff`, `#ffd23f`, `#fff`, `#4cc9f0`, `#fff`].forEach(
            (a, s) => {
              let l = -n.wheel + (s / 6) * 6.283,
                u = o(
                  i([t[0] + Math.cos(l) * 0.26, t[1] + Math.sin(l) * 0.26, 0]),
                );
              ((e.globalAlpha = 1 - r * 0.6),
                (e.strokeStyle = a),
                (e.lineWidth = (a === `#fff` ? 0.018 : 0.04) * c[3]),
                e.beginPath(),
                e.moveTo(c[0], c[1]),
                e.lineTo(u[0], u[1]),
                e.stroke());
            },
          ),
          (e.globalAlpha = 1),
          r > 0)
        )
          for (let a of [0, 2.1, 4.2]) {
            e.beginPath();
            for (let r = 0; r <= 8; r++) {
              let s = -n.wheel * 0.45 + a + r * 0.14,
                c = o(
                  i([
                    t[0] + Math.cos(s) * ep * 0.56,
                    t[1] + Math.sin(s) * ep * 0.56,
                    0,
                  ]),
                );
              e.lineTo(c[0], c[1]);
            }
            ((e.strokeStyle = `rgba(255,255,255,${r})`),
              (e.lineWidth = 0.035 * c[3]),
              e.stroke());
          }
        (a(l),
          (e.lineJoin = `round`),
          (e.lineWidth = 0.085 * c[3]),
          (e.strokeStyle = `#2e2a55`),
          e.stroke(),
          J(e, c[0], c[1], 0.05 * c[3], 0.05 * c[3], `#fff`));
      },
    });
  };
  r.solo || (c(tp, !1), c(np, !0));
  let l = `#ff5d7e`,
    u = (e) => sp(e, n.steer),
    d = u([0.2, 1.05, -0.33]),
    f = u([0.2, 1.05, 0.33]);
  r.solo ||
    (s([tp, rp, ip, tp], 0.06, l),
    s([[-0.25, 0.7, 0], ap, rp], 0.075, l),
    s(
      [u([0.38, 0.8, 0]), u([0.45, 0.62, 0.07]), u([0.55, ep, 0.07])],
      0.05,
      `#fff`,
    ),
    s(
      [u([0.38, 0.8, 0]), u([0.45, 0.62, -0.07]), u([0.55, ep, -0.07])],
      0.05,
      `#fff`,
    ),
    s([ap, u([0.32, 1, 0])], 0.06, `#fff`),
    s(
      [d, u([0.31, 1.02, -0.16]), u([0.31, 1.02, 0.16]), f],
      0.055,
      `#5b5690`,
      0.02,
    ),
    s([d, u([0.27, 1.04, -0.23])], 0.085, `#4cc9f0`, 0.04),
    s([f, u([0.27, 1.04, 0.23])], 0.085, `#4cc9f0`, 0.04),
    s([ip, [-0.27, 0.83, 0]], 0.05, `#5b5690`),
    s(
      [
        [-0.38, 0.84, 0],
        [-0.16, 0.84, 0],
      ],
      0.1,
      `#5b5690`,
    ));
  let p = (e) => {
    let t = -n.crank + (e > 0 ? 0 : Math.PI);
    return [rp[0] + Math.cos(t) * 0.16, rp[1] + Math.sin(t) * 0.16, e * 0.13];
  };
  if (!r.solo)
    for (let e of [-1, 1]) {
      let t = p(e);
      (s(
        [
          [rp[0], rp[1], e * 0.05],
          [t[0], t[1], e * 0.08],
        ],
        0.04,
        `#fff`,
        e * 0.001,
      ),
        s(
          [
            [t[0] - 0.05, t[1], t[2]],
            [t[0] + 0.05, t[1], t[2]],
          ],
          0.055,
          `#ffb627`,
        ));
    }
  let m = r.helpers ?? 0;
  if (m > 0)
    for (let e of [-1, 1]) {
      let t = 0.13 + (1 - m) * 0.7,
        n = e * (0.12 + 0.24 * m);
      (s(
        [
          [-0.52, ep, e * 0.05],
          [-0.52, t + 0.02, n],
        ],
        0.045,
        `#ffd23f`,
      ),
        s(
          Array.from({ length: 15 }, (e, r) => [
            -0.52 + Math.cos((r / 14) * 6.283) * 0.095 * m,
            t + Math.sin((r / 14) * 6.283) * 0.095 * m,
            n,
          ]),
          0.075 * m,
          `#5b5690`,
        ));
    }
  if (r.rider) {
    let t = r.rider;
    for (let e of [-1, 1]) {
      if (r.solo) {
        s(
          [
            [Q[0], 0.85, e * 0.12],
            [Q[0], 0.64, e * 0.13],
            [Q[0] + 0.12, 0.64, e * 0.13],
          ],
          0.075,
          `#ff9f2e`,
        );
        let t = Math.sin(i * 11) * 0.12;
        s(
          [
            [Q[0], Q[1], e * 0.30000000000000004],
            [Q[0], Q[1] + 0.2 + t, e * 0.56],
          ],
          0.13,
          `#f5b921`,
          0.05,
        );
        continue;
      }
      let t = p(e),
        n = [-0.17, 0.9, e * 0.15];
      (s(
        [
          n,
          [(n[0] + t[0]) / 2 + 0.13, (n[1] + t[1]) / 2 + 0.06, e * 0.17],
          [t[0], t[1] + 0.04, t[2]],
        ],
        0.06,
        `#ff9f2e`,
      ),
        s(
          [
            [t[0] - 0.05, t[1] + 0.045, t[2]],
            [t[0] + 0.09, t[1] + 0.045, t[2]],
          ],
          0.075,
          `#ff9f2e`,
          0.02,
        ));
      let a = e < 0 ? d : f;
      s(
        [
          [Q[0] + 0.02, Q[1] + 0.02, e * 0.30000000000000004],
          [(Q[0] + a[0]) / 2, Q[1] - 0.12, e * 0.37],
          [a[0] - 0.02, a[1] + 0.02, a[2]],
        ],
        0.12,
        `#f5b921`,
        0.05,
      );
    }
    s(
      [
        [Q[0] - op + 0.03, Q[1] - 0.1, 0],
        [Q[0] - op - 0.12, Q[1] + 0.02, 0],
      ],
      0.14,
      `#f5b921`,
    );
    let n = o(Q),
      c = o([Q[0], Q[1] + 0.3, 0]),
      l = Math.atan2(c[0] - n[0], n[1] - c[1]),
      u = op * n[3],
      m = (e, t, r) => {
        let i = o([Q[0] + e * op, Q[1] + t * op, r * op]);
        return { x: i[0], y: i[1], front: (n[2] - i[2]) / op };
      };
    a.push({
      d: n[2],
      fn: () => {
        let r = m(1.02, 0.02, 0),
          a = () => {
            (e.save(),
              e.translate(r.x, r.y),
              e.rotate(l),
              J(e, 0, 0, u * 0.23, u * 0.15, `#ff8a2b`),
              (t === `wow` || t === `dizzy`) &&
                J(e, 0, u * 0.05, u * 0.12, u * 0.08, `#7d2346`),
              e.restore());
          };
        (r.front <= 0.1 && a(), e.save(), e.translate(n[0], n[1]), e.rotate(l));
        let o = e.createRadialGradient(
          -u * 0.3,
          -u * 0.3,
          u * 0.1,
          0,
          0,
          u * 1.05,
        );
        (o.addColorStop(0, `#ffe778`),
          o.addColorStop(1, `#ffc926`),
          (e.fillStyle = o),
          e.beginPath(),
          e.ellipse(0, 0, u, u * 1.04, 0, 0, 7),
          e.fill(),
          (e.fillStyle = `#8f6ff0`),
          e.beginPath(),
          e.moveTo(-u * 1.03, -u * 0.3),
          e.bezierCurveTo(
            -u * 1.05,
            -u * 1.5,
            u * 1.05,
            -u * 1.5,
            u * 1.03,
            -u * 0.3,
          ),
          e.quadraticCurveTo(0, -u * 0.56, -u * 1.03, -u * 0.3),
          e.fill(),
          (e.strokeStyle = `#ffd23f`),
          (e.lineCap = `round`),
          (e.lineWidth = u * 0.13));
        for (let t of [-0.42, 0, 0.42])
          (e.beginPath(),
            e.moveTo(t * u, -u * (0.72 - Math.abs(t) * 0.1)),
            e.lineTo(t * u * 0.82, -u * (1.03 - Math.abs(t) * 0.12)),
            e.stroke());
        e.restore();
        for (let n of [-1, 1]) {
          let r = m(0.78, -0.14, n * 0.62);
          r.front > 0.05 &&
            J(
              e,
              r.x,
              r.y,
              u * 0.15 * Math.min(1, r.front * 1.6),
              u * 0.1,
              `rgba(255,90,110,.55)`,
            );
          let a = m(0.86, 0.17, n * 0.43);
          a.front < 0.05 ||
            (e.save(),
            e.translate(a.x, a.y),
            e.rotate(l),
            e.scale(F(0.45 + a.front * 0.8, 0, 1), 1),
            sf(e, t, i, u * 0.16),
            e.restore());
        }
        r.front > 0.1 && a();
        let s = m(0.92, -0.24, 0);
        t === `happy` &&
          s.front > 0.3 &&
          (e.save(),
          e.translate(s.x, s.y),
          e.rotate(l),
          cf(e, `awake`, u * 0.13),
          e.restore());
      },
    });
  }
  if (r.lock) {
    let t = o(u([0.36, 0.93, 0]));
    a.push({
      d: t[2] - 0.6,
      fn: () => {
        let n = 0.17 * t[3];
        (e.save(),
          e.translate(t[0], t[1]),
          (e.strokeStyle = `#5b5690`),
          (e.lineWidth = n * 0.3),
          e.beginPath(),
          e.arc(0, -n * 0.35, n * 0.52, Math.PI, 0),
          e.stroke(),
          (e.fillStyle = `#ffb627`),
          e.beginPath(),
          e.roundRect(-n * 0.85, -n * 0.35, n * 1.7, n * 1.35, n * 0.3),
          e.fill(),
          J(e, 0, n * 0.18, n * 0.2, n * 0.2, `#5a3500`),
          (e.fillStyle = `#5a3500`),
          e.fillRect(-n * 0.08, n * 0.2, n * 0.16, n * 0.42),
          e.restore());
      },
    });
  }
  a.sort((e, t) => t.d - e.d);
  for (let e of a) e.fn();
}

function lp(e, t, n, r) {
  if (Math.abs(n.steer) < 0.06 || r <= 0) return;
  let i = { ...n, lean: 0 },
    a = Array.from({ length: 13 }, (e, r) => {
      let a = r / 12,
        o = n.steer * 1.6 * a;
      return Z(
        t,
        $(i, [0.95 + Math.cos(o) * a * 1.7, 0.02, Math.sin(o) * a * 1.7]),
      );
    }),
    o = a[12],
    s = a[10],
    c = Math.atan2(o[1] - s[1], o[0] - s[0]),
    l = 0.2 * o[3];
  (e.save(),
    (e.globalAlpha = r),
    (e.lineCap = e.lineJoin = `round`),
    (e.strokeStyle = e.fillStyle = `#ffd23f`),
    (e.lineWidth = 0.1 * o[3]),
    e.beginPath());
  for (let t of a.slice(0, 12)) e.lineTo(t[0], t[1]);
  (e.stroke(),
    e.translate(o[0], o[1]),
    e.rotate(c),
    e.beginPath(),
    e.moveTo(l, 0),
    e.lineTo(-l * 0.5, -l * 0.75),
    e.lineTo(-l * 0.5, l * 0.75),
    e.fill(),
    e.restore());
}

function up(e, t, n, r) {
  if (r <= 0) return;
  let i = $(n, Q),
    a = Z(t, i),
    o = Z(t, [i[0], 0, i[2]]),
    s = Math.abs(n.lean) < 0.07;
  (e.save(),
    (e.globalAlpha = r),
    (e.strokeStyle = `#fff`),
    (e.lineWidth = 4),
    (e.lineCap = `round`),
    e.setLineDash([2, 11]),
    e.beginPath(),
    e.moveTo(a[0], a[1]),
    e.lineTo(o[0], o[1]),
    e.stroke(),
    e.setLineDash([]));
  let c = 0.13 * o[3];
  (J(e, o[0], o[1], c * 1.5, c * 0.72, `#fff`),
    J(e, o[0], o[1], c, c * 0.46, s ? `#3ddc84` : `#ff6b9a`),
    e.restore());
}

var dp = [
  [`🌳`, 3.4, 6],
  [`🌲`, 3.8, 6],
  [`🌳`, 2.9, 7],
  [`🌷`, 0.55, 1.8],
  [`🌼`, 0.45, 1.6],
  [`🐑`, 1.1, 3.4],
  [`🌻`, 0.8, 2.2],
  [`🍄`, 0.4, 1.8],
  [`🌲`, 3.2, 6],
  [`🐄`, 1.5, 5],
  [`🌼`, 0.45, 1.6],
  [`🌷`, 0.55, 1.8],
  [`🐇`, 0.6, 2.6],
  [`🌳`, 3.8, 8],
];

var fp = (e, t = 0) => {
  let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5;
  return n - Math.floor(n);
};

var pp = new Map();

function mp(e) {
  let t = pp.get(e);
  if (!t) {
    ((t = document.createElement(`canvas`)), (t.width = t.height = 200));
    let n = t.getContext(`2d`);
    (n.translate(100, 162), uf(n, e, 150), pp.set(e, t));
  }
  return t;
}

var hp = class {
  back;
  front;
  things = [];
  track = [];
  constructor(e = 64, t = 9, n = 56) {
    ((this.back = t), (this.front = n));
    for (let r = 0; r < e; r++)
      this.things.push(this.plant(r, 0, 0, 0, Math.random() * (t + n) - t, 0));
  }
  plant(e, t, n, r, i, a) {
    let [o, s, c] = dp[e % dp.length],
      l = (Math.random() < 0.5 ? -1 : 1) * (c + Math.random() ** 1.6 * 24);
    return {
      icon: o,
      size: s,
      x: t + Math.sin(r) * i + Math.cos(r) * l,
      z: n + Math.cos(r) * i - Math.sin(r) * l,
      hop: 0,
      born: a,
    };
  }
  tick(e, t, n, r, i) {
    this.things.forEach((a, o) => {
      let s = a.x - e,
        c = a.z - t,
        l = s * Math.sin(n) + c * Math.cos(n),
        u = s * Math.cos(n) - c * Math.sin(n);
      ((a.hop = Math.max(0, a.hop - i * 1.8)),
        (l < -this.back || Math.abs(u) > 60) &&
          (this.things[o] = this.plant(
            o,
            e,
            t,
            n,
            this.front - Math.random() * 6,
            r,
          )));
      let d = a.size > 2 ? 3.2 : 1.5;
      if (l > -1 && l < 9 && Math.abs(u) < d) {
        let e = Math.sign(u || 1) * i * 5;
        ((a.x += Math.cos(n) * e),
          (a.z -= Math.sin(n) * e),
          a.hop === 0 && (a.hop = 1));
      }
    });
  }
  mark(e, t) {
    let n = this.track[this.track.length - 1];
    (!n || Math.hypot(n[0] - e, n[1] - t) > 0.12) && this.track.push([e, t]);
  }
  draw(e, t, n, r) {
    let { g: i, w: a, h: o, t: s } = e,
      c = t.cy - t.f * Math.tan(t.pitch),
      l = i.createLinearGradient(0, 0, 0, c);
    (l.addColorStop(0, `#54b6f5`),
      l.addColorStop(1, `#d4f1ff`),
      (i.fillStyle = l),
      i.fillRect(0, 0, a, c + 2));
    let u = (e) =>
        t.cx + Math.atan2(Math.sin(e - t.yaw), Math.cos(e - t.yaw)) * t.f,
      d = Math.min(a, o) / 800;
    i.fillStyle = `rgba(255,255,255,.92)`;
    for (let e = 0; e < 9; e++) {
      let t = u(e * 0.7 + s * 0.004),
        n = c * (0.24 + fp(e) * 0.42),
        r = (26 + fp(e, 2) * 22) * Math.max(0.7, d);
      (i.beginPath(),
        i.arc(t, n, r, 0, 7),
        i.closePath(),
        i.moveTo(t, n + r * 0.3),
        i.arc(t - r * 1.1, n + r * 0.3, r * 0.7, 0, 7),
        i.closePath(),
        i.moveTo(t + r, n + r * 0.25),
        i.arc(t + r * 1.1, n + r * 0.25, r * 0.75, 0, 7),
        i.fill());
    }
    for (let [e, n] of [
      [0, `#a9dfae`],
      [1, `#8fd48f`],
    ]) {
      i.fillStyle = n;
      for (let r = 0; r < 12; r++)
        ((i.fillStyle = n),
          i.beginPath(),
          i.ellipse(
            u(r * 0.5236 + e * 0.27),
            c + 6,
            t.f * (0.34 + fp(r, e) * 0.12),
            t.f * (0.055 + fp(r, e + 5) * 0.05) * (1.25 - e * 0.45),
            0,
            Math.PI,
            0,
          ),
          i.fill());
    }
    let f = i.createLinearGradient(0, c, 0, o);
    (f.addColorStop(0, `#93dc7c`),
      f.addColorStop(0.45, `#7bd06b`),
      f.addColorStop(1, `#5fbd5b`),
      (i.fillStyle = f),
      i.fillRect(0, c, a, o - c + 2),
      (i.lineCap = `round`),
      (i.strokeStyle = `#58b557`));
    let p = 1.5,
      m = n + 5,
      h = Math.round((t.p[0] + Math.sin(t.yaw) * m) / p),
      g = Math.round((t.p[2] + Math.cos(t.yaw) * m) / p);
    for (let e = -11; e <= 11; e++)
      for (let n = -11; n <= 11; n++) {
        let r = h + e,
          o = g + n,
          s = Z(t, [(r + fp(r, o)) * p, 0, (o + fp(o, r)) * p]);
        if (s[2] < 0.8 || s[0] < -20 || s[0] > a + 20) continue;
        ((i.globalAlpha = F((15 - s[2]) / 6, 0, 1)),
          (i.lineWidth = 0.035 * s[3]));
        let c = 0.07 * s[3];
        (i.beginPath(),
          i.moveTo(s[0] - c, s[1] - c),
          i.lineTo(s[0], s[1]),
          i.lineTo(s[0] + c, s[1] - c),
          i.stroke());
      }
    if (((i.globalAlpha = 1), this.track.length > 1)) {
      ((i.strokeStyle = `#c99b5e`), (i.lineJoin = `round`));
      let e = null;
      for (let [n, r] of this.track.slice(-420)) {
        let a = Z(t, [n, 0, r]);
        (e &&
          e[2] > 0.5 &&
          a[2] > 0.5 &&
          ((i.lineWidth = Math.max(1, 0.1 * a[3])),
          i.beginPath(),
          i.moveTo(e[0], e[1]),
          i.lineTo(a[0], a[1]),
          i.stroke()),
          (e = a));
      }
    }
    let _ = [
      ...r.map((e) => ({ d: Z(t, e.at)[2], fn: e.fn })),
      ...this.things.map((e) => {
        let r = Z(t, [e.x, 0, e.z]);
        return {
          d: r[2],
          fn: () => {
            let t = e.size * r[3];
            if (
              r[2] < 1 ||
              r[0] < -t ||
              r[0] > a + t ||
              ((i.globalAlpha =
                Math.min(1, (s - e.born) * 1.5) *
                F((r[2] - n * 0.72) / 1.2, 0, 1)),
              i.globalAlpha <= 0)
            )
              return;
            J(i, r[0], r[1], t * 0.34, t * 0.07, `rgba(24,70,40,.18)`);
            let o = Math.sin(Math.min(1, e.hop) * Math.PI) * 0.35 * r[3];
            (i.drawImage(
              mp(e.icon),
              r[0] - t * 0.62,
              r[1] - t * 1.02 - o,
              t * 1.24,
              t * 1.24,
            ),
              (i.globalAlpha = 1));
          },
        };
      }),
    ].sort((e, t) => t.d - e.d);
    for (let e of _) e.fn();
    i.globalAlpha = 1;
  }
};

var gp = class {
  list = [];
  puff(e, t, n = 1) {
    for (let r = 0; r < 26; r++)
      this.list.push({
        x: e,
        y: t,
        vx: (Math.random() - 0.5) * 460 * n,
        vy: -Math.random() * 420 * n,
        r: Math.random() * 6,
        a: 1,
        c: [`#3fae52`, `#9be07a`, `#fff`, `#ffd23f`][r % 4],
      });
  }
  draw(e, t) {
    let { g: n } = e;
    this.list = this.list.filter((e) => (e.a -= t * 1.2) > 0);
    for (let e of this.list)
      ((e.vy += 900 * t),
        (e.x += e.vx * t),
        (e.y += e.vy * t),
        (e.r += t * 6),
        n.save(),
        (n.globalAlpha = Math.min(1, e.a * 2)),
        n.translate(e.x, e.y),
        n.rotate(e.r),
        J(n, 0, 0, 8, 3.5, e.c),
        n.restore());
  }
};

var _p = [`🐑`, `🐇`, `🐄`, `🐕`, `🐖`, `🐈`, `🐓`];

function em(e) {
  let t = _f(),
    n = new hp(76, 48, 26),
    r = new gp(),
    i = !1,
    a = !1,
    o = 0,
    s = 1,
    c = 0,
    l = !1,
    u = !1,
    d = !1,
    f = null,
    p = 0,
    m = X(),
    h = X(),
    g = [0, 0],
    _ = df(e, (e, f) => {
      let { g: p, w: m, sh: _, t: v } = e,
        y = Math.min(m, _ * 1.2);
      a && (o = Math.max(0, o - f * 0.045));
      let b = u ? 0 : o * 9;
      ((t.z += b * f),
        (t.spin += ((u ? 14 : o * 24) - t.spin) * Math.min(1, f * 4)),
        (t.wheel += t.spin * f),
        a || (t.crank += o * (u ? 0 : 7) * f),
        l &&
          !u &&
          ((c += Math.sin(t.lean) * 4.2 * f),
          (t.lean += c * f),
          t.lean < -1.32 &&
            ((t.lean = -1.32), (u = !0), W.flop(), (i = !0), h.done())),
        !u && o > 0.02 && n.mark(t.x + 0, t.z - 0.52),
        n.tick(t.x, t.z, 0, v, f));
      let x = y * 1.42,
        S = gf([t.x, 0.62, t.z], -2.05, 0.2, 5, x, m * 0.5, _ * 0.58);
      if (i) {
        i = !1;
        let e = Z(S, $(t, [0, 0.6, 0]));
        r.puff(e[0], e[1], y / 700);
      }
      if (
        (n.draw(e, S, 5, [
          {
            at: $(t, [0, 0, 0]),
            fn: () =>
              cp(
                p,
                S,
                t,
                {
                  rider: u ? `dizzy` : l ? `wow` : o > 0.55 ? `happy` : `awake`,
                  helpers: s,
                  lock: !0,
                },
                v,
              ),
          },
        ]),
        r.draw(e, f),
        o > 0.5 && !u)
      ) {
        ((p.strokeStyle = `rgba(255,255,255,${(o - 0.5) * 1.2})`),
          (p.lineCap = `round`),
          (p.lineWidth = 5));
        for (let e = 0; e < 7; e++) {
          let t = m * 1.2 - ((v * (1.1 + e * 0.09) + e * 0.37) % 1.4) * m,
            n = _ * (0.24 + e * 0.09);
          (p.beginPath(), p.moveTo(t, n), p.lineTo(t + 90, n), p.stroke());
        }
      }
      if (a) {
        let e = Z(S, $(t, [-0.1, 0.32, 0.2]));
        g = [e[0], e[1]];
        let n = Math.max(84, y * 0.17);
        if (
          ((p.lineCap = `round`),
          (p.lineWidth = 16),
          (p.strokeStyle = `rgba(255,255,255,.45)`),
          p.beginPath(),
          p.arc(e[0], e[1], n, 0, 7),
          p.stroke(),
          (p.strokeStyle = `#ffd23f`),
          p.beginPath(),
          p.arc(
            e[0],
            e[1],
            n,
            -Math.PI / 2,
            -Math.PI / 2 + Math.max(0.001, o) * Math.PI * 2,
          ),
          p.stroke(),
          !d || o < 0.02)
        ) {
          let t = v * 3.4;
          (p.save(),
            p.translate(
              e[0] + Math.cos(t) * n + 6,
              e[1] + Math.sin(t) * n + 44,
            ),
            uf(p, `👆`, 48),
            p.restore());
        }
      }
    }),
    v = (e) => {
      if (!a) return;
      ((d = !0), (t.crank += e), (o = F(o + e * (0.034 - o * 0.012), 0, 1)));
      let n = Math.floor(t.crank / Math.PI);
      (n > p && W.chain(o),
        (p = n),
        o > 0.985 && ((a = !1), (o = 1), W.win(), m.done()));
    };
  return (
    ff(_, {
      down: (e) => (f = Math.atan2(e.y - g[1], e.x - g[0])),
      move: (e) => {
        let t = Math.atan2(e.y - g[1], e.x - g[0]),
          n = f === null ? 0 : Math.atan2(Math.sin(t - f), Math.cos(t - f));
        ((f = t),
          Math.hypot(e.x - g[0], e.y - g[1]) > 18 &&
            v(Math.min(0.9, Math.abs(n))));
      },
      up: (e) => e.far < 12 && v(1.6),
    }),
    {
      async pedal() {
        ((a = !0), await m.wait);
      },
      async free() {
        (W.pop(),
          await e.scope.tween(700, (e) => (s = hf(1, 0, Y(0, 1, e)))),
          await e.scope.wait(450),
          (t.lean = -0.05),
          (l = !0),
          await h.wait,
          (o = 0),
          await e.scope.wait(900));
      },
    }
  );
}

function tm(e) {
  let t = _f(),
    n = _f();
  ((n.x = -0.75), (n.z = -0.75), (n.heading = 0.25));
  let r = new hp(),
    i = new gp(),
    a = !1,
    o = 0,
    s = 0,
    c = `wait`,
    l = !1,
    u = 0,
    d = 0,
    f = 0,
    p = null,
    m = X(),
    h = X(),
    g = X(),
    _ = 0,
    v = 0,
    y = df(e, (e, m) => {
      let { g, w: y, sh: x, t: S } = e,
        C = Math.min(y, x * 1.2);
      if (
        ((d += m),
        c === `roll` && (o += (1 - o) * Math.min(1, m * 1.5)),
        c === `slow` && (o = Math.max(0.12, o - m * 0.17)),
        c === `roll` || c === `slow`)
      ) {
        let e = F(t.lean * 1.7 + s * 0.42, -0.62, 0.62);
        t.steer += (e - t.steer) * Math.min(1, m * 14);
        for (let e = 0; e < 4; e++)
          ((s += (Math.sin(t.lean) * 3 - t.steer * 6.5 * o * o) * (m / 4)),
            (t.lean += (m / 4) * s));
        ((s += Math.sin(S * 3.1) * 0.12 * m),
          Math.abs(t.lean) > 1.3 &&
            ((t.lean = Math.sign(t.lean) * 1.3),
            (c = `down`),
            (o = 0),
            W.flop(),
            (a = !0),
            h.done()));
      }
      let w = o * 4.6;
      ((t.heading += w * t.steer * 0.35 * m),
        (t.x += Math.sin(t.heading) * w * m),
        (t.z += Math.cos(t.heading) * w * m),
        (t.wheel += (w / 0.35) * m),
        (t.spin = w * 2.4),
        w &&
          r.mark(
            t.x - Math.sin(t.heading) * 0.52,
            t.z - Math.cos(t.heading) * 0.52,
          ),
        (u +=
          Math.atan2(Math.sin(t.heading - u), Math.cos(t.heading - u)) *
          Math.min(1, m * 1.5)),
        r.tick(t.x, t.z, t.heading, S, m));
      let T = gf([t.x, 0.55, t.z], u - 0.42, 0.27, 5, C * 1.42, y / 2, x * 0.6);
      if (a) {
        a = !1;
        let e = Z(T, $(t, [0, 0.4, 0]));
        i.puff(e[0], e[1], C / 700);
      }
      if (f > 0) {
        let e = hf(4.2, 0.55, f),
          r = $({ ...t, lean: 0 }, [-e, 0, -Math.sign(t.lean) * 0.85]);
        ((n.x = r[0]),
          (n.z = r[2]),
          (n.heading = t.heading + Math.sign(t.lean) * 0.7 * f));
      }
      let E = f > 0 && f < 1 ? Math.abs(Math.sin(S * 11)) * 0.22 : 0,
        D = Z(T, [n.x, 0, n.z])[2];
      (r.draw(e, T, 5, [
        {
          at: $(t, [0, 0, 0]),
          fn: () => {
            (lp(
              g,
              T,
              t,
              c === `roll` ? F((Math.abs(t.steer) - 0.1) * 6, 0, 1) : 0,
            ),
              cp(g, T, t, {}, S));
          },
        },
        {
          at: [n.x, 0, n.z],
          fn: () => {
            if (D < 1.2) return;
            let e = E * (T.f / D);
            (g.save(),
              g.translate(0, -e),
              cp(g, T, n, { solo: !0, rider: `happy` }, S),
              g.restore());
          },
        },
      ]),
        i.draw(e, m));
      let O = Z(T, $(t, [0, 0.62, 0]));
      if (
        ((_ = O[0]),
        (v = O[1]),
        c === `wait` &&
          d > 0.4 &&
          b &&
          pf(e, [y / 2 + C * 0.1, x * 0.82], [y / 2 + C * 0.1, x * 0.42]),
        l && d > 1.2)
      ) {
        let t = Math.floor(S / 1.7) % 2 ? 1 : -1;
        pf(
          e,
          [O[0] + t * C * 0.36, O[1] - 20],
          [O[0] + t * C * 0.16, O[1] - 20],
        );
      }
      if (p) {
        let e = (S - p.t) / 0.45;
        e > 1
          ? (p = null)
          : ((g.strokeStyle = `rgba(255,255,255,${1 - e})`),
            (g.lineWidth = 8 * (1 - e) + 2),
            g.beginPath(),
            g.arc(p.x, p.y, 16 + e * 62, 0, 7),
            g.stroke());
      }
    }),
    b = !1,
    x = () => {
      c === `wait` &&
        b &&
        ((c = `roll`), (o = 0.75), (s = 0.25), W.whirl(), m.done());
    };
  return (
    ff(y, {
      move: (e) => e.far > 50 && x(),
      up: (e) => {
        c === `wait` && e.far < 12
          ? x()
          : l &&
            Math.hypot(e.x - _, e.y - v) < Math.min(y.w, y.sh * 1.2) * 0.5 &&
            ((l = !1),
            (s += e.x < _ ? 1.25 : -1.25),
            (p = { x: e.x, y: e.y, t: y.t }),
            W.pop(),
            g.done());
      },
    }),
    {
      async push() {
        ((d = 0), (b = !0), await m.wait, await e.scope.wait(2200));
      },
      async poke() {
        ((g = X()),
          (d = 0),
          (l = !0),
          await g.wait,
          await e.scope.wait(1500),
          W.sparkle(),
          await e.scope.wait(400));
      },
      async slowDown() {
        ((c = `slow`),
          await h.wait,
          await e.scope.wait(400),
          await e.scope.tween(1500, (e) => (f = Math.max(0.001, Y(0, 1, e)))));
      },
    }
  );
}

function nm(e) {
  let t = _f(),
    n = new hp(),
    r = new gp(),
    i = !1,
    a = `calm`,
    o = 1,
    s = 1,
    c = 0,
    l = 0.9,
    u = 0,
    d = 0,
    f = 0,
    p = 0,
    m = 0,
    h = 0,
    g = 0,
    _ = 0,
    v = X(),
    y = X(),
    b = -1,
    x = 0,
    S = 0,
    C = df(e, (e, d) => {
      let { g: h, w: C, h: E, sh: D, t: O } = e,
        k = Math.min(C, D * 1.2);
      ((o += (s - o) * Math.min(1, d * 5)),
        (g += (_ - g) * Math.min(1, d * 5)));
      let A = d * o,
        j = a === `down` || a === `map` ? 0 : 3.4;
      if (a === `calm`) {
        let e = Math.sin(O * 2.1) * 0.035;
        ((t.lean += (e - t.lean) * Math.min(1, d * 5)),
          (t.steer +=
            (e * 1.5 - t.heading * 0.55 - t.steer) * Math.min(1, d * 6)));
      } else if (a === `tip`) {
        ((f += d),
          S > 0 && (S -= d) <= 0 && (u = 0),
          (t.steer += (u - t.steer) * Math.min(1, d * 12)));
        let e = Math.sign(t.lean),
          n = Math.min(1, d * 60) * d * Math.max(o, 0.55);
        ((c += (Math.sin(t.lean) * l - t.steer * 5.2 - c * 0.35) * n),
          (t.lean += c * n * 1),
          e &&
            Math.sign(t.lean) !== e &&
            ((a = `calm`), (c = 0), (u = 0), v.done()),
          Math.abs(t.lean) > 1.3 &&
            ((t.lean = Math.sign(t.lean) * 1.3),
            (a = `down`),
            W.flop(),
            (i = !0),
            y.done()));
      }
      ((t.heading += j * t.steer * 0.42 * A),
        (t.x += Math.sin(t.heading) * j * A),
        (t.z += Math.cos(t.heading) * j * A),
        j && (t.crank += A * 5),
        (t.spin = j * 2.9 * o),
        (t.wheel += (j / 0.35) * A),
        (p +=
          Math.atan2(Math.sin(t.heading - p), Math.cos(t.heading - p)) *
          Math.min(1, A * 1.5)),
        j && n.mark(...w()),
        n.tick(t.x, t.z, t.heading, O, A));
      let ee = gf(
        [t.x, 0.62, t.z],
        p - 0.58,
        0.34,
        5,
        k * 1.36,
        C / 2,
        D * 0.6,
      );
      if (i) {
        i = !1;
        let e = Z(ee, $(t, [0, 0.6, 0]));
        r.puff(e[0], e[1], k / 700);
      }
      let te =
        a === `down` ? `dizzy` : Math.abs(t.lean) > 0.3 ? `wow` : `happy`;
      if (
        (n.draw(e, ee, 5, [
          {
            at: $(t, [0, 0, 0]),
            fn: () => {
              (cp(h, ee, t, { rider: te }, O),
                lp(h, ee, t, +(a === `tip`)),
                up(h, ee, t, a === `down` ? 0 : g));
            },
          },
        ]),
        r.draw(e, d),
        b >= 0 && m === 0)
      ) {
        let e = Math.min(19, C * 0.045);
        for (let t = 0; t < x; t++) {
          let n = C / 2 + (t - (x - 1) / 2) * e * 2.7,
            r = C < 700 ? 176 : 92;
          (J(h, n, r, e, e, t < b ? `#ffd23f` : `rgba(30,60,90,.35)`),
            (h.strokeStyle = `#fff`),
            (h.lineWidth = 3),
            h.beginPath(),
            h.arc(n, r, e, 0, 7));
          for (let i = 0; i < 3; i++)
            (h.moveTo(
              n + Math.cos(i * 1.05 + O * (t < b ? 3 : 0)) * e,
              r + Math.sin(i * 1.05 + O * (t < b ? 3 : 0)) * e,
            ),
              h.lineTo(
                n - Math.cos(i * 1.05 + O * (t < b ? 3 : 0)) * e,
                r - Math.sin(i * 1.05 + O * (t < b ? 3 : 0)) * e,
              ));
          h.stroke();
        }
      }
      if (a === `tip` && f > (b < 0 ? 0.4 : 2)) {
        let n = Z(ee, $(t, Q)),
          r = Math.min(n[1] + 0.55 * n[3], D * 0.86),
          i = Math.floor(O / 1.7) % 2 ? 1 : -1;
        pf(e, [C / 2, r], [C / 2 + i * k * 0.24, r]);
      }
      m > 0 && T(C, E, D, O);
    }),
    w = () => [
      t.x - Math.sin(t.heading) * 0.52,
      t.z - Math.cos(t.heading) * 0.52,
    ];
  function T(e, t, r, i) {
    let { g: a } = C;
    (a.save(),
      (a.globalAlpha = m),
      (a.fillStyle = `#7bd06b`),
      a.fillRect(0, 0, e, t));
    let o = n.track,
      s = o[0],
      c = o[o.length - 1],
      l = Math.hypot(c[0] - s[0], c[1] - s[1]),
      u = (c[0] - s[0]) / l,
      d = (c[1] - s[1]) / l,
      f = o.map(([e, t]) => [
        ((e - s[0]) * u + (t - s[1]) * d) / l,
        (e - s[0]) * d - (t - s[1]) * u,
      ]),
      p = Math.max(...f.map((e) => Math.abs(e[1])), 0.1),
      g = Math.max(56, e * 0.1),
      _ = (t) => [
        g + t[0] * (e - g * 2),
        r * 0.55 - (t[1] / p) * Math.min(r * 0.2, e * 0.26),
      ];
    [`🌳`, `🌼`, `🌷`, `🐑`, `🌳`, `🍄`, `🌼`, `🌲`].forEach((t, n) => {
      let i = Math.min(e, r) * (n % 3 ? 0.08 : 0.14);
      a.drawImage(
        mp(t),
        ((n * 0.618 + 0.16) % 1) * e - i / 2,
        (n % 2 ? 0.86 : 0.24) * r - i / 2 + (n % 5) * 6,
        i,
        i,
      );
    });
    let v = Math.max(2, Math.floor(h * f.length));
    a.lineCap = a.lineJoin = `round`;
    for (let [e, t] of [
      [`#e8c58c`, 26],
      [`#b98748`, 10],
    ]) {
      ((a.strokeStyle = e), (a.lineWidth = t), a.beginPath());
      for (let e of f.slice(0, v)) a.lineTo(..._(e));
      a.stroke();
    }
    let y = _(f[v - 1]),
      b = _(f[Math.max(0, v - 8)]);
    (a.translate(y[0], y[1]),
      a.rotate(Math.atan2(y[1] - b[1], y[0] - b[0])),
      (a.lineWidth = 7),
      (a.strokeStyle = `#2e2a55`),
      a.beginPath(),
      a.moveTo(-34, 0),
      a.lineTo(38, Math.sin(i * 6) * 2 * (1 - h)),
      a.stroke(),
      (a.strokeStyle = `#5b5690`),
      a.beginPath(),
      a.moveTo(20, -17),
      a.lineTo(20, 17),
      a.stroke(),
      J(a, -4, 0, 21, 21, `#ffd23f`),
      J(a, 16, 0, 8, 5, `#ff8a2b`),
      J(a, -6, 0, 16, 17, `#8f6ff0`),
      a.restore());
  }
  let E = (e) => {
    a === `tip` && ((u = F(e, -1, 1) * 0.46), Math.abs(u) > 0.1 && (f = -1.5));
  };
  ff(C, {
    down: (e) => ((d = e.x), (S = 0)),
    move: (e) => e.far > 8 && E((e.x - d) / (Math.min(C.w, 700) * 0.16)),
    up: (e) => {
      e.far < 12 && a === `tip`
        ? (E(e.x < C.w / 2 ? -1 : 1), (S = 0.7))
        : (u = 0);
    },
  });
  let D = (e) => {
    let t = e.key === `ArrowLeft` ? -1 : +(e.key === `ArrowRight`);
    t && a === `tip` && (E(t), (S = 0.5));
  };
  (addEventListener(`keydown`, D),
    e.scope.add(() => removeEventListener(`keydown`, D)));
  let O = async (e, n) => (
      (t.lean = n * e),
      (c = e * 0.1),
      (u = 0),
      (f = 0),
      (v = X()),
      (y = X()),
      (a = `tip`),
      Promise.race([v.wait.then(() => !0), y.wait.then(() => !1)])
    ),
    k = async () => {
      await e.scope.wait(1100);
      let n = t.lean,
        r = t.heading;
      ((c = 0),
        (t.steer = 0),
        W.pop(),
        await e.scope.tween(500, (e) => {
          ((t.lean = n * (1 - Y(0, 1, e))), (t.heading = r * (1 - Y(0, 1, e))));
        }),
        (a = `calm`));
    },
    A = async () => {
      ((s = 0.04),
        (_ = 1),
        (a = `frozen`),
        await e.scope.tween(700, (e) => (t.lean = -0.36 * Y(0, 1, e))));
    };
  return {
    freeze: A,
    async tryOut(t) {
      for (s = 0.45, l = 0.35; !(await O(-1, 0.36)); )
        (t(), (s = 1), await k(), await A(), (s = 0.45));
      (W.sparkle(), W.note(7), (s = 0.2), await e.scope.wait(500));
    },
    async ride(t, r, i) {
      ((s = 1), (_ = 0), (x = t), (b = 0), (l = 0.8), (n.track.length = 0));
      let a = 1;
      for (; b < t; ) {
        await e.scope.wait(650 + Math.random() * 500);
        let t = n.track.length;
        if (await O(a, 0.1))
          (W.note(b),
            b++,
            r(b),
            (a = Math.random() < 0.8 ? -a : a),
            (l = Math.min(1.5, l + 0.12)));
        else {
          (i(a),
            (l = 0.6),
            await k(),
            (n.track.length = Math.min(n.track.length, t)));
          let [e, r] = w(),
            [o, s] = n.track[t - 1] ?? [e, r];
          for (let t of n.track) ((t[0] += e - o), (t[1] += r - s));
        }
      }
      await e.scope.wait(700);
    },
    async above() {
      (W.whoosh(), (a = `map`), await e.scope.tween(700, (e) => (m = e)));
      let t = 0;
      await e.scope.tween(3600, (e) => {
        ((h = e), Math.floor(e * 9) > t && W.note(t++));
      });
    },
  };
}

var rm = 0.42;

function im(e) {
  let t = _f();
  t.lean = rm;
  let n = new hp(56, 50, 4),
    r = new gp(),
    i = !1,
    a = `rest`,
    o = !1,
    s = 0,
    c = 0,
    l = !1,
    u = -1,
    d = X(),
    f = [0, 0],
    p = 100,
    m = df(e, (e, l) => {
      let { g: m, w: h, sh: g, t: _ } = e,
        v = Math.min(h, g * 1.2);
      (a === `free` &&
        ((s += Math.sin(t.lean) * 4.6 * l),
        (t.lean += s * l),
        Math.abs(t.lean) > 1.32 &&
          ((t.lean = Math.sign(t.lean) * 1.32),
          (a = `down`),
          W.flop(),
          (i = !0),
          d.done())),
        a === `perfect` &&
          ((t.lean *= Math.exp(-l * 9)),
          (c += l),
          (u = F(c / 2.7, 0, 1)) === 1 &&
            ((t.lean = 0.02), (s = 0.12), (a = `free`), W.squeak())),
        (t.steer = Math.sin(_ * 9) * (a === `free` ? 0.16 : 0)),
        n.tick(0, 0, 0, _, 0));
      let y = gf(
        [0, 0.68, 0],
        Math.PI - 0.16,
        0.16,
        5,
        v * 1.5,
        h / 2,
        g * 0.57,
      );
      if (i) {
        i = !1;
        let e = Z(y, $(t, [0, 0.6, 0]));
        r.puff(e[0], e[1], v / 700);
      }
      let b =
        a === `down`
          ? `dizzy`
          : a === `free`
            ? `wow`
            : a === `perfect`
              ? `happy`
              : `awake`;
      (n.draw(e, y, 5, [
        { at: [0, 0, 0], fn: () => cp(m, y, t, { rider: b }, _) },
      ]),
        r.draw(e, l));
      let x = Z(y, [0, 0, 0]),
        S = Z(y, $(t, Q));
      if (((f = [x[0], x[1]]), (p = 1.13 * x[3]), a !== `down`)) {
        let e = v * 0.032,
          n = S[0] - Math.sin(t.lean) * p * 0.62,
          r = S[1] - Math.cos(t.lean) * p * 0.62;
        (m.save(),
          m.translate(n, r),
          m.rotate(-t.lean),
          (m.fillStyle = `#fff`),
          m.beginPath(),
          m.roundRect(-e * 3.5, -e, e * 7, e * 2, e),
          m.fill(),
          (m.fillStyle = Math.abs(t.lean) < 0.05 ? `#3ddc84` : `#bfeaff`),
          m.beginPath(),
          m.roundRect(-e * 3.1, -e * 0.62, e * 6.2, e * 1.24, e * 0.62),
          m.fill(),
          (m.fillStyle = `#5b5690`),
          m.fillRect(-e * 0.95, -e * 0.62, e * 0.12, e * 1.24),
          m.fillRect(e * 0.83, -e * 0.62, e * 0.12, e * 1.24),
          J(m, F(t.lean * 9, -1, 1) * e * 2.4, 0, e * 0.62, e * 0.46, `#fff`),
          m.restore());
      }
      if (u >= 0) {
        let e = Y(0, 1, u),
          n = Z(y, $(t, [0.2, 1.12, 0.33])),
          r = +(a === `down`),
          i = h * 0.96 + (n[0] - h * 0.96) * e,
          o = g * 0.2 + (n[1] - g * 0.2) * e + Math.sin(_ * 5) * 26 * (1 - e),
          s = v * 0.1;
        r ||
          (m.save(),
          m.translate(i, o - s * 0.2),
          m.scale(0.55 + 0.45 * Math.abs(Math.sin(_ * (u < 1 ? 13 : 3))), 1),
          m.drawImage(mp(`🦋`), -s / 2, -s / 2, s, s),
          m.restore());
      }
      o && a === `rest` && pf(e, [S[0], S[1]], [x[0] - p * 0.03, x[1] - p]);
    }),
    h = (e, n) => {
      let r = F(-Math.atan2(e - f[0], Math.max(p * 0.35, f[1] - n)), -0.8, 0.8);
      (Math.sign(r) !== Math.sign(t.lean) && W.blip(), (t.lean = r));
    },
    g = () => {
      ((o = !1),
        (s = 0),
        l
          ? ((c = 0), (a = `perfect`), W.sparkle())
          : (Math.abs(t.lean) < 0.035 &&
              (t.lean = 0.035 * (Math.random() < 0.5 ? -1 : 1)),
            (a = `free`)));
    };
  return (
    ff(m, {
      down: (e) => {
        !o ||
          Math.hypot(e.x - f[0], e.y - (f[1] - p * 0.8)) > p * 1.25 ||
          ((a = `held`), W.squeak());
      },
      move: (e) => a === `held` && e.far > 6 && h(e.x, e.y),
      up: (e) => {
        a === `held` &&
          (e.far < 12 && (t.lean = 0.04),
          Math.abs(t.lean) > 0.3
            ? ((a = `rest`), (t.lean = rm * Math.sign(t.lean)))
            : g());
      },
    }),
    {
      async go(n = !1) {
        if (a === `down`) {
          let n = t.lean;
          await e.scope.tween(
            600,
            (e) => (t.lean = n + (rm * Math.sign(n) - n) * Y(0, 1, e)),
          );
        }
        ((u = -1),
          (a = `rest`),
          (l = n),
          (d = X()),
          (o = !0),
          await d.wait,
          await e.scope.wait(700));
      },
    }
  );
}

var am = {
  id: `why-bike-balances`,
  date: `2026-12-25`,
  emoji: `🚲`,
  thumb: nf,
  cover: function (e, t) {
    let n = _f(),
      r = new hp(76, 48, 26),
      i = [],
      a = 0,
      o = df(e, (e, o) => {
        let { g: s, w: c, sh: l, t: u } = e,
          d = Math.min(c, l * 1.2);
        ((a = Math.max(0, a - o * 1.6)),
          (n.lean = Math.sin(u * 1.3) * 0.07),
          (n.steer = Math.sin(u * 1.3 - 0.3) * 0.12),
          (n.heading = Math.sin(u * 1.3 - 1.6) * 0.09));
        let f = 2.3;
        ((n.z += f * Math.cos(n.heading) * o),
          (n.x += f * Math.sin(n.heading) * o),
          (n.wheel += (f / 0.35) * o),
          (n.crank += o * 4.5),
          r.mark(n.x - Math.sin(n.heading) * 0.52, n.z - 0.52),
          r.tick(n.x, n.z, 0, u, o));
        let p = c > l,
          m = gf(
            [n.x, 0.62, n.z],
            -2.05,
            0.2,
            5,
            d * (t === `intro` ? 1.12 : 1),
            c * (p ? 0.58 : 0.64),
            l * (t === `intro` ? 0.67 : 0.6),
          );
        if (
          (r.draw(e, m, 5, [
            {
              at: [n.x, 0, n.z],
              fn: () => cp(s, m, n, { rider: a > 0 ? `happy` : `awake` }, u),
            },
            ...i.map((e, t) => {
              let r = Y(0, 1, (u - e.born) / 1.3),
                i = $({ ...n, x: 0, lean: 0, heading: 0 }, [
                  -1.5 - t * 0.72 - (1 - r) * 7,
                  0,
                  t % 2 ? 0.5 : -0.35,
                ]);
              return {
                at: i,
                fn: () => {
                  let n = Z(m, i),
                    r = 0.85 * n[3],
                    a = Math.abs(Math.sin(u * 5.5 + t * 0.9)) * 0.2 * n[3];
                  (s.save(),
                    s.translate(n[0], n[1] - a),
                    s.scale(-1, 1),
                    s.drawImage(
                      mp(e.icon),
                      -r * 0.62,
                      -r * 1.02,
                      r * 1.24,
                      r * 1.24,
                    ),
                    s.restore());
                },
              };
            }),
          ]),
          a > 0)
        ) {
          let e = Z(m, $(n, [0.32, 1.08, 0]));
          ((s.strokeStyle = `rgba(255,210,63,${a})`), (s.lineWidth = 5));
          for (let t of [0, 0.35])
            (s.beginPath(),
              s.arc(e[0], e[1], (1 - a + t) * d * 0.13, 0, 7),
              s.stroke());
        }
      });
    t === `intro` &&
      ff(o, {
        down: () => {
          (W.bell(),
            (a = 1),
            i.length < _p.length && i.push({ icon: _p[i.length], born: o.t }));
        },
      });
  },
  guesses: [
    {
      id: `wheels`,
      icon: rf,
      correct: !1,
      async play(e) {
        let { owl: t } = e,
          n = em(e),
          r = [
            { label: R(`wheels.choices.fall`), value: `fall` },
            { label: R(`wheels.choices.stay`), value: `stay` },
          ],
          i = await G(e, R(`wheels.predict`), r);
        (t.say(R(`wheels.pedal`)),
          await n.pedal(),
          await t.say(R(`wheels.free`)),
          await n.free(),
          await t.say(R(`wheels.look`)),
          await q(e, r, `fall`, R(`wheels.retry`)),
          await t.talk([K(i, `fall`), ...R(`wheels.after`)]),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `straight`,
      icon: af,
      correct: !1,
      async play(e) {
        let { owl: t } = e,
          n = im(e),
          r = [
            { label: R(`straight.choices.stay`), value: `stay` },
            { label: R(`straight.choices.fall`), value: `fall` },
          ],
          i = await G(e, R(`straight.predict`), r);
        (t.say(R(`straight.try1`)),
          await n.go(),
          t.say(R(`straight.try2`)),
          await n.go(),
          t.say(R(`straight.try3`)),
          await n.go(!0),
          await t.say(R(`straight.look`)),
          await q(e, r, `fall`, R(`straight.retry`)),
          await t.talk([K(i, `fall`), ...R(`straight.after`)]),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `bar`,
      icon: `<svg viewBox="0 0 80 80" aria-hidden="true">
  <g transform="rotate(-16 40 46)"><rect x="35" y="46" width="10" height="32" rx="5" fill="#2e2a55"/><path d="M40 34V54" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  <path d="M10 42Q24 32 40 34T70 42" fill="none" stroke="#5b5690" stroke-width="7" stroke-linecap="round"/><path d="M8 43L18 37M72 43L62 37" stroke="#4cc9f0" stroke-width="10" stroke-linecap="round"/><circle cx="40" cy="34" r="6" fill="#ffd23f"/></g>
  <path d="M17 19Q40 3 63 19" fill="none" stroke="#ff6b9a" stroke-width="5" stroke-linecap="round"/><path d="M8 25L11 10L24 20ZM72 25L69 10L56 20Z" fill="#ff6b9a"/>
</svg>`,
      correct: !0,
      async play(e) {
        let { owl: t, scope: n } = e,
          r = nm(e),
          i = [
            { label: R(`bar.sides.left`), value: `left` },
            { label: R(`bar.sides.right`), value: `right` },
          ];
        (await t.say(R(`bar.start`)), await n.wait(900), await r.freeze());
        let a = await G(e, R(`bar.predict`), i);
        (t.say(R(`bar.tryOut`)),
          await r.tryOut(() => void t.say(R(`bar.fell`))),
          await t.say(R(`bar.look`)),
          await q(e, i, `left`, R(`bar.retry`)),
          await t.talk([K(a, `left`), ...R(`bar.after`)]),
          await t.waitTap(),
          t.say(R(`bar.ride`)),
          await r.ride(
            6,
            (e) => e === 3 && void t.say(R(`bar.steady`)),
            (e) => void t.say(R(e < 0 ? `bar.againLeft` : `bar.againRight`)),
          ),
          t.say(R(`bar.above`)),
          await r.above(),
          await t.talk(R(`bar.wavy`)),
          await e.next(R(`bar.noRider`)),
          W.whoosh(),
          (e.stage.innerHTML = ``));
        let o = tm(e),
          s = [
            { label: R(`ghost.choices.fall`), value: `fall` },
            { label: R(`ghost.choices.stay`), value: `stay` },
          ],
          c = await G(e, R(`ghost.predict`), s);
        (t.say(R(`ghost.push`)),
          await o.push(),
          t.say(R(`ghost.poke1`)),
          await o.poke(),
          t.say(R(`ghost.poke2`)),
          await o.poke(),
          await t.say(R(`ghost.look`)),
          await q(e, s, `stay`, R(`ghost.retry`)),
          await t.talk([K(c, `stay`), ...R(`ghost.after`)]),
          await t.waitTap(),
          t.say(R(`ghost.slow`)),
          await o.slowDown(),
          await t.talk(R(`ghost.end`)),
          await e.next(H(`foundIt`)));
      },
    },
  ],
  badge: `🚲`,
};

export { am as bikeLesson };
