// Reorganized from the original local reference build; see source/README.md.
import { clamp as F } from "../engine/dom.js";
import {
  uf,
  fillEllipse as J,
  sf,
  cf,
  X,
  mountCanvas as df,
  hf,
  Y,
  pf,
  lf,
  mf,
  ff,
} from "../engine/canvas.js";
import { owlSvg as ds } from "../components/layout.js";
import { soundEffects as W } from "../audio/effects.js";
import { earthText as z, ea, uiText as H } from "../locales/index.js";
import {
  predict as G,
  chooseUntilCorrect as q,
  predictionFeedback as K,
} from "../engine/scene.js";

var om =
  `-45,-78,-43,-80,-54,-81.-68,-71,-71,-73,-75,-72,-70,-69.-180,-85,-143,-85,-154,-84,-153,-82,-157,-81,-146,-80,-155,-79,-158,-77,-151,-77,-145,-75,-114,-74,-101,-75,-104,-73,-69,-73,-67,-72,-69,-70,-67,-67,-58,-63,-66,-68,-62,-71,-61,-74,-71,-77,-77,-77,-74,-78,-78,-79,-58,-83,-29,-80,-36,-79,-35,-78,-18,-75,-7,-71,27,-70,34,-69,39,-70,55,-66,61,-68,69,-68,68,-72,70,-72,88,-66,96,-67,103,-66,106,-67,114,-66,120,-67,135,-65,137,-67,145,-67,171,-72,164,-76,167,-79,162,-79,160,-81,178,-84.-68,-54,-65,-55,-69,-55,-75,-53.145,-41,148,-41,148,-43,146,-44.173,-41,174,-41,173,-44,169,-47,167,-46.175,-36,179,-38,175,-42,173,-35.50,-14,47,-25,44,-25,44,-16,49,-12.144,-14,153,-26,153,-31,150,-37,146,-39,141,-38,138,-34,137,-35,138,-33,136,-35,131,-31,118,-35,115,-34,116,-32,113,-26,114,-22,121,-20,126,-14,130,-15,132,-11,136,-12,135,-15,140,-18,142,-11.134,-1,135,-3,138,-2,145,-4,151,-11,145,-8,143,-9,138,-8,138,-5,133,-4,132,-3,134,-2,131,-1.125,1,120,0,121,-1,123,-1,122,-2,123,-5,121,-3,119,-5,120,1.106,-6,103,-4,95,5,104,0,106,-3.118,2,119,1,116,-4,110,-3,109,0,110,2,117,7,119,5.126,8,125,6,124,8,122,7,125,10.121,19,122,14,124,13,120,15.-80,23,-74,20,-78,20,-82,23,-85,22.141,37,140,35,136,33,131,34,132,33,130,31,129,33,139,38,140,41,142,40.144,44,146,43,140,42,142,46.-56,51,-53,49,-53,47,-59,48.144,51,145,49,143,49,144,46,142,46,142,53,143,54.-7,52,-10,52,-10,54,-7,55.-3,59,-3,56,2,53,1,51,-5,50,-3,51,-5,52,-5,53,-3,54,-6,57.-85,66,-80,64,-87,64.-15,66,-14,65,-19,63,-24,66.-180,69,-170,66,-173,64,-179,66,-180,65,180,65,177,65,179,62,164,60,162,55,157,51,156,57,164,63,160,61,157,61,155,59,142,59,135,55,140,54,141,52,138,46,128,40,129,35,126,34,125,40,121,39,122,41,118,39,119,37,122,37,119,35,122,32,122,28,116,23,110,20,109,22,106,20,109,13,105,9,100,13,99,9,103,6,104,1,101,3,98,8,97,17,94,16,91,23,87,21,80,16,80,10,78,8,73,21,70,21,66,25,57,26,48,30,52,24,56,26,60,22,55,17,43,13,43,17,35,30,34,28,32,30,37,19,43,12,45,10,51,12,51,11,48,4,39,-5,41,-15,35,-20,35,-24,33,-26,32,-29,28,-33,20,-35,12,-18,14,-11,9,-1,9,4,4,6,-9,5,-17,12,-17,22,-6,36,10,37,11,37,10,34,19,30,22,33,34,31,36,37,28,37,26,39,34,42,42,42,37,45,39,47,35,46,36,45,34,44,31,47,28,43,29,41,23,40,24,38,22,36,20,42,13,46,13,44,18,40,17,40,16,38,9,44,3,43,-2,37,-9,37,-9,43,-1,44,-1,46,-5,49,8,54,9,57,11,58,10,55,11,54,20,54,22,57,24,57,23,59,29,60,21,61,22,63,25,65,22,66,18,63,17,61,19,60,16,56,13,55,10,59,6,59,6,63,19,70,25,71,40,68,40,66,33,67,37,64,37,65,44,66,43,69,46,68,46,67,54,69,60,68,61,70,69,68,67,71,73,73,74,68,72,66,75,68,73,71,75,73,76,71,81,72,81,74,104,78,114,76,109,74,127,74,131,71,140,71,140,73,161,69,179,69.49,41,50,40,49,38,54,37,53,40,55,41,50,45,53,45,53,47,47,45.-91,69,-87,67,-86,70,-83,70,-81,68,-93,62,-95,59,-92,57,-82,55,-80,51,-79,53,-80,55,-77,57,-79,59,-78,62,-74,62,-70,61,-68,58,-65,60,-56,52,-60,50,-66,50,-71,47,-65,49,-64,46,-60,46,-65,44,-66,44,-64,45,-67,45,-71,43,-70,42,-76,39,-76,37,-76,39,-76,36,-81,31,-80,25,-84,30,-97,28,-98,22,-96,19,-92,19,-90,21,-87,22,-89,16,-83,15,-84,11,-81,9,-77,9,-72,12,-72,9,-70,12,-68,11,-62,11,-57,6,-51,4,-50,0,-40,-3,-36,-5,-35,-7,-39,-13,-41,-22,-48,-25,-54,-34,-58,-34,-57,-37,-65,-41,-63,-43,-67,-46,-66,-48,-69,-51,-68,-52,-71,-54,-75,-52,-76,-49,-74,-47,-76,-47,-73,-42,-74,-43,-70,-20,-76,-15,-81,-6,-80,-3,-81,-1,-77,4,-78,8,-81,7,-86,10,-87,13,-103,18,-114,32,-115,30,-109,23,-112,25,-117,33,-121,35,-124,40,-125,48,-123,47,-123,49,-127,51,-134,58,-147,61,-152,59,-151,61,-158,56,-165,54,-157,59,-162,59,-166,61,-161,65,-168,66,-162,66,-167,68,-157,71,-137,69,-128,70,-109,67,-106,69,-96,67,-94,69,-96,70,-95,72.-114,73,-108,72,-108,73,-107,73,-101,70,-102,69,-116,69,-117,70,-112,70,-119,72.-87,73,-72,72,-68,70,-67,69,-69,69,-62,67,-64,65,-68,66,-65,63,-69,64,-66,62,-78,64,-74,65,-73,68,-79,70,-89,70,-90,72.-100,74,-97,74,-97,72,-102,73.-93,73,-95,72,-96,73,-91,74.-120,71,-126,72,-124,74,-125,74,-118,74,-116,73.-108,76,-106,75,-118,75.58,71,52,71,56,75,69,77,58,74,55,72.-95,77,-80,75,-92,75,-97,77.18,80,22,79,16,77,10,80.100,79,91,80,96,81.-87,80,-91,78,-97,80,-92,81.-68,83,-62,82,-77,79,-75,79,-81,76,-89,76,-88,78,-85,78,-88,78,-85,79,-87,80,-82,80,-92,82.-27,84,-21,83,-31,82,-12,81,-20,80,-18,80,-20,79,-18,77,-22,77,-19,74,-25,72,-22,71,-26,71,-26,70,-22,70,-40,65,-43,60,-48,61,-52,64,-54,67,-51,70,-55,70,-51,71,-56,72,-55,73,-59,76,-69,76,-71,77,-67,77,-73,78,-66,79,-68,80,-63,82`.split(
    `.`,
  );

var sm = Math.PI * 2;

var cm = 0.41;

var lm = 0.2;

var um = [0.8, -0.34, 0.5];

var dm = { lat: 4, lon: -150 };

function fm([e, t, n], r) {
  let i = Math.cos(r),
    a = Math.sin(r),
    o = e * i + n * a,
    s = -e * a + n * i,
    c = t * Math.cos(lm) - s * Math.sin(lm),
    l = t * Math.sin(lm) + s * Math.cos(lm);
  return [
    o * Math.cos(cm) + c * Math.sin(cm),
    o * Math.sin(cm) - c * Math.cos(cm),
    l,
  ];
}

var pm = (e, t) => {
  let n = (e * Math.PI) / 180,
    r = (t * Math.PI) / 180;
  return [Math.sin(r) * Math.cos(n), Math.sin(n), Math.cos(r) * Math.cos(n)];
};

var mm = (e, t, n) => fm(pm(e, t), n);

function hm(e, t, n) {
  let r = e * e + t * t;
  if (r >= 1) return null;
  let i = e * Math.cos(cm) + t * Math.sin(cm),
    a = e * Math.sin(cm) - t * Math.cos(cm),
    o = Math.sqrt(1 - r),
    s = a * Math.cos(lm) + o * Math.sin(lm),
    c = -a * Math.sin(lm) + o * Math.cos(lm),
    l = ((Math.atan2(i, c) - n) * 180) / Math.PI;
  return {
    lat: (Math.asin(F(s, -1, 1)) * 180) / Math.PI,
    lon: ((((l + 180) % 360) + 360) % 360) - 180,
  };
}

var gm = om.map((e) => {
  let t = e.split(`,`).map(Number);
  return Array.from({ length: t.length / 2 }, (e, n) => [
    t[n * 2],
    t[n * 2 + 1],
  ]);
});

for (let e of gm)
  e.reduce(
    (t, [n, r], i) =>
      t + n * e[(i + 1) % e.length][1] - e[(i + 1) % e.length][0] * r,
    0,
  ) < 0 && e.reverse();

var _m = gm.map((e) => ({
  ice:
    e.every(([, e]) => e < -58) ||
    e.every(([e, t]) => t > 58 && e > -75 && e < -15),
  pts: e.flatMap(([t, n], r) => {
    let [i, a] = e[(r + 1) % e.length],
      o = Math.min(12, Math.ceil(Math.hypot(i - t, a - n) / 9));
    return Array.from({ length: o }, (e, r) =>
      pm(n + ((a - n) * r) / o, t + ((i - t) * r) / o),
    );
  }),
}));

function eh(e, t) {
  let n = e.map((e) => fm(e, t)),
    r = n.findIndex((e, t) => e[2] >= 0 && n[(t || n.length) - 1][2] < 0);
  if (r < 0) return n[0][2] >= 0 ? [n.map((e) => [e[0], e[1]])] : [];
  let i = (e, t) => {
      let n = e[2] / (e[2] - t[2]),
        r = e[0] + (t[0] - e[0]) * n,
        i = e[1] + (t[1] - e[1]) * n,
        a = Math.hypot(r, i) || 1;
      return [r / a, i / a];
    },
    a = [];
  for (let e = 0; e < n.length; e++) {
    let t = n[(r + e) % n.length],
      o = n[(r + e + n.length - 1) % n.length];
    t[2] >= 0
      ? (o[2] < 0 && a.push([i(o, t)]), a[a.length - 1].push([t[0], t[1]]))
      : o[2] >= 0 && a[a.length - 1].push(i(o, t));
  }
  let o = [],
    s = new Set(a),
    c = (e) => Math.atan2(e[1], e[0]);
  for (let e of a) {
    if (!s.has(e)) continue;
    let t = [],
      n = e;
    for (;;) {
      (s.delete(n), t.push(...n));
      let r = c(n[n.length - 1]),
        i = (e) => {
          let t = (((r - c(e[0])) % sm) + sm) % sm;
          return t > 5.5 ? 0 : t;
        },
        a = [e, ...s].reduce((e, t) => (i(t) < i(e) ? t : e));
      for (let e = 0.08; e < i(a); e += 0.08)
        t.push([Math.cos(r - e) * 1.01, Math.sin(r - e) * 1.01]);
      if (a === e) break;
      n = a;
    }
    o.push(t);
  }
  return o;
}

function th(e, t) {
  let n = !1;
  for (let r of gm)
    for (let i = 0, a = r.length - 1; i < r.length; a = i++)
      r[i][1] > e != r[a][1] > e &&
        t <
          ((r[a][0] - r[i][0]) * (e - r[i][1])) / (r[a][1] - r[i][1]) +
            r[i][0] &&
        (n = !n);
  return n;
}

function nh(e, t, n, r, i) {
  let a = mm(t, n, r);
  if (a[2] < 0.02) return;
  let o = fm(pm(0, n + 90), r),
    s = fm(pm(t - 90, n), r);
  (e.save(), e.transform(o[0], o[1], s[0], s[1], a[0], a[1]), i(), e.restore());
}

var rh = (e) => {
  let t = Math.sin(e * 127.1) * 43758.5;
  return t - Math.floor(t);
};

var ih = [
  [34, -120],
  [42, -30],
  [-20, -30],
  [-24, 70],
  [28, 155],
  [54, 95],
  [-38, -105],
  [-30, 178],
  [8, 42],
  [-46, 20],
];

var ah = [
  [32, 116],
  [36, 139],
  [23, 78],
  [49, 8],
  [52, 20],
  [40, -78],
  [36, -118],
  [-23, -46],
  [30, 31],
  [-26, 28],
  [-6, 107],
  [-33, 150],
  [8, 5],
  [20, -99],
  [55, 38],
  [-34, -58],
  [28, 106],
  [41, 116],
  [14, 100],
  [42, -88],
];

var oh = Array.from({ length: 34 }, (e, t) => ({
  lat: (Math.asin(1 - (2 * (t + 0.5)) / 34) * 180) / Math.PI,
  lon: ((t * 137.5) % 360) - 180,
  r: 0.16 + rh(t) * 0.16,
}));

function sh(e, t, n, r, i, a, o, s) {
  let c = s
    .map((e) => ({ o: e, p: mm(e.lat, e.lon, i) }))
    .filter(({ p: e }) => e[2] >= 0 === o);
  c.sort((e, t) => e.p[2] - t.p[2]);
  for (let { o: i, p: o } of c) {
    let s = a - i.born;
    if (s < 0) continue;
    let c = 1 - Math.exp(-7 * s) * Math.cos(s * 14);
    if ((i.gone && (c *= F(1 - (a - i.gone) * 2.5, 0, 1)), c <= 0.01)) continue;
    (e.save(), e.translate(t + o[0] * r * 0.985, n + o[1] * r * 0.985));
    let l = Math.hypot(o[0], o[1]);
    (e.rotate(
      Math.atan2(o[0], -o[1]) *
        Math.min(1, l * l * 1.15) *
        (o[1] > 0 && l < 0.9 ? l * l : 1),
    ),
      e.scale(c, c),
      uf(e, i.icon, i.size * r),
      e.restore());
  }
}

function ch(e, t, n, r, i, a, o = {}) {
  let s = o.melt ?? 0,
    c = 1 - F(s * 1.6, 0, 1);
  {
    let i = e.createRadialGradient(t, n, r * 0.96, t, n, r * 1.34),
      a = s > 0.4 ? `255,130,50` : `110,190,255`;
    (i.addColorStop(0, `rgba(${a},.6)`),
      i.addColorStop(0.3, `rgba(${a},.2)`),
      i.addColorStop(1, `rgba(${a},0)`),
      (e.fillStyle = i),
      e.beginPath(),
      e.arc(t, n, r * 1.34, 0, sm),
      e.fill());
  }
  if (
    (o.riders && sh(e, t, n, r, i, a, !1, o.riders),
    e.save(),
    e.beginPath(),
    e.arc(t, n, r, 0, sm),
    e.clip(),
    e.translate(t, n),
    e.scale(r, r),
    s < 1 && c > 0)
  ) {
    let t = e.createRadialGradient(0.3, -0.35, 0.1, 0, 0, 1.05);
    (t.addColorStop(0, `#5cc3ff`),
      t.addColorStop(0.55, `#2f97f0`),
      t.addColorStop(1, `#1c6fd4`),
      (e.fillStyle = t),
      e.fillRect(-1, -1, 2, 2));
    let n = new Path2D(),
      r = new Path2D();
    for (let e of _m) {
      let t = e.ice ? r : n;
      for (let n of eh(e.pts, i))
        (n.forEach((e, n) => (n ? t.lineTo(...e) : t.moveTo(...e))),
          t.closePath());
    }
    ((e.lineJoin = `round`),
      (e.lineWidth = 0.075),
      (e.strokeStyle = `#7fdcff`),
      e.stroke(n),
      e.stroke(r),
      (e.lineWidth = 0.02),
      (e.strokeStyle = e.fillStyle = `#6fd267`),
      e.fill(n),
      e.stroke(n),
      (e.strokeStyle = e.fillStyle = `#fff`),
      e.fill(r),
      e.stroke(r),
      nh(e, 90, 0, i, () => J(e, 0, 0, 0.17, 0.17, `#fff`)));
    for (let [t, n] of ih)
      nh(e, t, n + a * 0.7, i, () => {
        (J(e, -0.09, 0.015, 0.07, 0.045, `rgba(255,255,255,.92)`),
          J(e, 0.09, 0.015, 0.06, 0.04, `rgba(255,255,255,.92)`),
          J(e, 0, -0.01, 0.09, 0.066, `rgba(255,255,255,.92)`));
      });
  }
  if (s > 0) {
    e.globalAlpha = 1 - c;
    let t = e.createRadialGradient(0.2, -0.25, 0.05, 0, 0, 1);
    (t.addColorStop(0, `#ffe678`),
      t.addColorStop(0.5, `#ff9a3c`),
      t.addColorStop(1, `#ee4a2c`),
      (e.fillStyle = t),
      e.fillRect(-1, -1, 2, 2),
      oh.forEach((t, n) =>
        nh(e, t.lat, t.lon, i, () => {
          let r = t.r * F(0.75 + (1 - s) * 1.6, 0, 1.5);
          (J(e, 0, 0, r * 1.25, r, `rgba(120,40,40,.55)`),
            J(e, 0, 0, r * 1.05, r * 0.8, n % 2 ? `#8a3b36` : `#75312f`));
        }),
      ),
      (e.globalAlpha = 1));
  }
  if (s < 0.5) {
    let t = e.createLinearGradient(
      um[0] * -0.62,
      um[1] * -0.62,
      um[0] * 0.12,
      um[1] * 0.12,
    );
    if (
      (t.addColorStop(0, `rgba(14,16,74,${0.68 * (1 - s * 2)})`),
      t.addColorStop(1, `rgba(14,16,74,0)`),
      (e.fillStyle = t),
      e.fillRect(-1, -1, 2, 2),
      s === 0 && !o.wild)
    )
      for (let [t, [n, r]] of ah.entries()) {
        let a = mm(n, r, i),
          o = F(-0.25 - lh(a), 0, 0.3) / 0.3;
        if (!(a[2] < 0.1 || !o)) {
          e.globalAlpha = o;
          for (let n = 0; n < 3; n++)
            J(
              e,
              a[0] + (rh(t * 3 + n) - 0.5) * 0.09,
              a[1] + (rh(t * 5 + n) - 0.5) * 0.07,
              0.012,
              0.012,
              `#ffe27a`,
            );
          e.globalAlpha = 1;
        }
      }
  }
  let l = mm(dm.lat, dm.lon, i),
    u = o.mood ?? (lh(l) < -0.28 ? `sleep` : `awake`);
  for (let t of [-1, 1])
    (nh(e, dm.lat - 7, dm.lon + t * 25, i, () =>
      J(e, 0, 0, 0.075, 0.05, `rgba(255,110,150,.75)`),
    ),
      nh(e, dm.lat + 3, dm.lon + t * 15, i, () => sf(e, u, a, 0.075)));
  (nh(e, dm.lat - 7, dm.lon, i, () => cf(e, u, 0.085)),
    (e.strokeStyle = `rgba(255,255,255,.35)`),
    (e.lineWidth = 0.035),
    e.beginPath(),
    e.arc(0, 0, 0.95, -1.15, 0.1),
    e.stroke(),
    e.restore(),
    o.riders && sh(e, t, n, r, i, a, !0, o.riders));
}

var lh = (e) => e[0] * um[0] + e[1] * um[1] + e[2] * um[2] * 0.3;

var uh = (e) => (-e * Math.PI) / 180;

function dh(e) {
  return _m
    .flatMap((t) => eh(t.pts, uh(e)))
    .map(
      (e) =>
        `M${e.map((e) => `${e[0].toFixed(2)} ${e[1].toFixed(2)}`).join(`L`)}Z`,
    )
    .join(``);
}

var fh = (e, t, n) => `<g transform="translate(${e} ${t}) scale(${n})">
  <ellipse cx="-8" cy="0" rx="3.6" ry="4.6" fill="#1c2250"/><ellipse cx="8" cy="0" rx="3.6" ry="4.6" fill="#1c2250"/>
  <circle cx="-6.800" cy="-1.800" r="1.500" fill="#fff"/><circle cx="9.200" cy="-1.800" r="1.500" fill="#fff"/>
  <path d="M-3.500 5 q3.500 4 7 0" stroke="#1c2250" stroke-width="1.900" fill="none" stroke-linecap="round"/>
  <ellipse cx="-14" cy="5.500" rx="3.200" ry="2" fill="#ff6e96" opacity=".75"/><ellipse cx="14" cy="5.500" rx="3.200" ry="2" fill="#ff6e96" opacity=".75"/></g>`;

var ph = (e, t, n, r, i) => `
  <clipPath id="${e}"><circle cx="${t}" cy="${n}" r="${r}"/></clipPath>
  <circle cx="${t}" cy="${n}" r="${r}" fill="#349bf2"/>
  <g clip-path="url(#${e})">
    <path transform="translate(${t} ${n}) scale(${r})" d="${dh(-150)}" fill="#6fd267" stroke="#7fdcff" stroke-width=".05" stroke-linejoin="round"/>
    <circle cx="${t + r * 0.32}" cy="${n - r * 0.18}" r="${r * 1.12}" fill="none" stroke="#1b1f63" stroke-width="${r * 0.42}" opacity=".26"/>
  </g>
  ${fh(t, n, i)}`;

var mh = ds
  .replace(
    `<svg viewBox="0 0 120 132" aria-hidden="true">`,
    `<svg x="20" y="98" width="62" height="68" viewBox="0 0 120 132">`,
  )
  .replaceAll(`owl-eye-`, `es-th-eye-`);

var hh = `
<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="es-th-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b164f"/><stop offset="1" stop-color="#5a3aa6"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#es-th-sky)"/>
  ${[
    [30, 24],
    [74, 52],
    [112, 20],
    [236, 22],
    [288, 40],
    [300, 96],
    [22, 78],
    [262, 150],
    [204, 14],
    [120, 160],
    [306, 150],
  ]
    .map(
      ([e, t], n) =>
        `<circle cx="${e}" cy="${t}" r="${n % 3 ? 1.5 : 2.6}" fill="${n % 2 ? `#fff` : `#ffe9a8`}"/>`,
    )
    .join(``)}
  <path d="M92 126 A92 27 -20 0 1 262 62" fill="none" stroke="#ffe14d" stroke-width="5" stroke-linecap="round" opacity=".45"/>
  <circle cx="178" cy="92" r="72" fill="#6ebeff" opacity=".22"/>
  ${ph(`es-th-ball`, 178, 92, 62, 1.5)}
  <path class="es-th-ring" d="M92 126 A92 27 -20 0 0 256 70" fill="none" stroke="#ffe14d" stroke-width="6" stroke-linecap="round"/>
  <path d="M269 55 L262.500 78 L246 64Z" fill="#ffe14d" stroke="#ffe14d" stroke-width="3" stroke-linejoin="round"/>
  ${mh}
</svg>`;

var gh = `<svg viewBox="0 0 80 80" aria-hidden="true">
  ${ph(`es-ic-w`, 54, 44, 23, 0.72)}
  <g stroke="#8fd8ff" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M4 28 H24 q8 0 8-8 q0-6-6-6 q-5 0-5 4"/><path d="M4 42 H25"/><path d="M4 56 H22 q8 0 8 7 q0 6-6 6 q-4 0-5-4"/></g>
</svg>`;

var _h = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <circle cx="40" cy="40" r="34" fill="#349bf2"/><path d="M12 24 Q24 6 42 7 Q40 18 28 22 Q26 30 14 32Z M58 66 Q48 70 44 62 Q52 54 66 58Z" fill="#6fd267"/>
  <circle cx="40" cy="41" r="23" fill="#2b2270" stroke="#fff" stroke-width="3"/>
  <g fill="#ffd23f">${[0, 45, 90, 135].map((e) => `<rect x="36" y="24" width="8" height="34" rx="3" transform="rotate(${e} 40 41)"/>`).join(``)}<circle cx="40" cy="41" r="12.500"/></g>
  <circle cx="40" cy="41" r="5" fill="#2b2270"/>
</svg>`;

var eg = `<svg viewBox="0 0 80 80" aria-hidden="true">
  <g fill="none" stroke-linecap="round"><path d="M8 52 A35 13 -20 0 1 70 27" stroke="#ffcf8a" stroke-width="4" stroke-dasharray="1 8"/></g>
  <circle cx="40" cy="40" r="20" fill="#ff9a3c"/><path d="M24 32 Q32 22 42 22 Q38 30 28 34Z M46 56 Q54 54 58 46 Q50 46 46 50Z" fill="#c9502f"/>
  ${fh(40, 40, 0.8)}
  <path d="M8 53 A35 13 -20 0 0 66 36" stroke="#ffc13b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M73 28 L69 41 L60 33Z" fill="#ffc13b"/>
  <g fill="#ff8fb0"><circle cx="14" cy="22" r="3.500"/><circle cx="66" cy="62" r="4"/></g><circle cx="22" cy="68" r="3" fill="#c79bff"/><circle cx="62" cy="12" r="3" fill="#ffcf8a"/>
</svg>`;

var tg = Array.from({ length: 170 }, (e, t) => ({
  x: Math.random(),
  y: Math.random(),
  r: t % 14 ? 0.6 + Math.random() * 1.2 : 2.2 + Math.random() * 1.4,
  p: Math.random() * 9,
  c: [`#fff`, `#ffe9a8`, `#bfe3ff`, `#ffd0e6`][t % 4],
}));

function ng(e, t = 1, n = 0) {
  let { g: r, w: i, h: a, t: o } = e;
  r.globalAlpha = t;
  let s = r.createLinearGradient(0, 0, i * 0.3, a);
  (s.addColorStop(0, `#171347`),
    s.addColorStop(0.55, `#2b2270`),
    s.addColorStop(1, `#4a318f`),
    (r.fillStyle = s),
    r.fillRect(0, 0, i, a));
  for (let e of tg) {
    let s = (((e.x + n * (0.4 + e.r * 0.2)) % 1) + 1) % 1;
    if (
      ((r.globalAlpha = t * (0.45 + 0.55 * Math.abs(Math.sin(o * 0.8 + e.p)))),
      (r.fillStyle = e.c),
      r.beginPath(),
      e.r < 2)
    )
      r.arc(s * i, e.y * a, e.r, 0, 7);
    else
      for (let t = 0; t < 8; t++)
        r.lineTo(
          s * i + Math.cos((t * Math.PI) / 4) * e.r * (t % 2 ? 0.8 : 2.6),
          e.y * a + Math.sin((t * Math.PI) / 4) * e.r * (t % 2 ? 0.8 : 2.6),
        );
    r.fill();
  }
  r.globalAlpha = 1;
}

var rg = 0.41;

var ig = [`#ffcf8a`, `#ff9d6e`, `#ffe6b8`, `#c9a2ff`, `#ff86a8`, `#ffb86b`];

var ag = [`#ff9d6e`, `#ffc46b`, `#c79bff`, `#ff8fb0`, `#8fc4ff`];

var og = [
  { melt: 1, riders: [] },
  { melt: 0, riders: [] },
  {
    melt: 0,
    riders: [
      [`🦕`, 45, -105, 0.34],
      [`🌴`, 12, -14, 0.24],
      [`🦖`, 48, 105, 0.32],
      [`🌋`, 0, 22, 0.26],
      [`🦕`, -20, 135, 0.3],
      [`🌿`, -12, -58, 0.2],
      [`🌴`, 28, 78, 0.24],
    ],
  },
  {
    melt: 0,
    riders: [
      [`🏠`, 38, 112, 0.22],
      [`🌳`, 52, 40, 0.24],
      [`🗼`, 47, 4, 0.24],
      [`🦁`, 2, 22, 0.22],
      [`🌳`, -8, -58, 0.24],
      [`🏠`, 40, -98, 0.22],
      [`🐼`, 30, 98, 0.2],
      [`🦘`, -25, 134, 0.22],
      [`🐳`, 24, -165, 0.24],
      [`⛵`, 32, -42, 0.2],
    ],
  },
];

function sg(e) {
  let t = 0,
    n = !1,
    r = !1,
    i = !1,
    a = 0,
    o = 0,
    s = !1,
    c = uh(-150),
    l = 1,
    u = ``,
    d = 0,
    f = !1,
    p = 0,
    m = [],
    h = X(),
    g = X(),
    _ = 0,
    v = Array.from({ length: 760 }, (e, t) => ({
      r: 0.1 + 0.9 * Math.sqrt(Math.random()),
      a: Math.random() * 6.283,
      z: (Math.random() - 0.5) * 0.16,
      s: 0.9 + Math.random() * 2.6,
      c: ig[t % ig.length],
      v: 0.8 + Math.random() * 0.4,
    })),
    y = Array.from({ length: 15 }, (e, t) => ({
      r: 0.3 + 0.62 * ((t * 0.618) % 1),
      a: t * 2.4,
      s: 0.7 + ((t * 5) % 7) / 10,
      c: ag[t % 5],
    })),
    b = df(e, (e, g) => {
      let { g: b, w: x, sh: S, t: C } = e;
      if (n) {
        t = Math.min(1, t + g * (r ? 0.17 : 0.006));
        let e = Math.floor(t * 10);
        (e > _ && W.note((_ = e) - 1),
          t >= 1 && ((n = !1), (s = !0), (o = 1), W.win(), h.done()));
      }
      ng(e, 1, C * 0.002);
      let w = Math.min(x * 0.47, S * 0.62),
        T = Math.min(x * 0.3, S * 0.29),
        E = x / 2,
        D = S * 0.56,
        O = hf(1, 0.3, Y(0, 1, t)),
        k = 0.2 / (O * O);
      a += g * k;
      let A = T * 0.92 * Y(0.04, 1, t);
      if (s) {
        ((c += g * 1.25),
          (p = Math.max(0, p - g * 2.2)),
          ch(b, E, D, T * (1 + Math.sin(p * Math.PI * 2) * p * 0.09), c, C, {
            melt: l,
            mood: p > 0 ? `happy` : void 0,
            riders: m,
            wild: d < 3,
          }),
          (b.strokeStyle = `rgba(255,225,77,.9)`),
          (b.lineWidth = 5),
          (b.lineCap = `round`),
          b.beginPath(),
          b.ellipse(E, D, T * 1.32, T * 0.8, rg, 0.55, 2.5),
          b.stroke());
        let t = (e, t) => {
            let n = Math.cos(e) * T * 1.32 * t,
              r = Math.sin(e) * T * 0.8 * t;
            return [
              E + n * Math.cos(rg) - r * Math.sin(rg),
              D + n * Math.sin(rg) + r * Math.cos(rg),
            ];
          },
          n = t(0.55, 1),
          r = Math.atan2(n[1] - t(0.72, 1)[1], n[0] - t(0.72, 1)[0]);
        (b.save(),
          b.translate(...n),
          b.rotate(r),
          (b.fillStyle = `#ffe14d`),
          b.beginPath(),
          b.moveTo(16, 0),
          b.lineTo(-6, -11),
          b.lineTo(-6, 11),
          b.fill(),
          b.restore(),
          f && pf(e, [E, D + 26], [E, D]));
      } else {
        let o = b.createRadialGradient(E, D, 0, E, D, w * O * 1.1);
        (o.addColorStop(0, `rgba(255,170,90,${0.35 + t * 0.4})`),
          o.addColorStop(1, `rgba(255,120,120,0)`),
          (b.fillStyle = o),
          b.fillRect(E - w * 1.2, D - w * 1.2, w * 2.4, w * 2.4));
        let s = hf(0.42, 0.9, t),
          c = (e, t, n) => {
            let r = Math.cos(t) * e * w * O,
              i = Math.sin(t) * e * w * O,
              a = i * s * 0.9 + n * w * O;
            return [
              E + r * Math.cos(rg) - a * Math.sin(rg),
              D + r * Math.sin(rg) + a * Math.cos(rg),
              i,
            ];
          },
          l = (e) => {
            for (let t of v) {
              let n = c(t.r, t.a - a * t.v, t.z);
              n[2] > 0 === e &&
                ((Math.hypot(n[0] - E, n[1] - D) < A * 0.9 && !e) ||
                  ((b.fillStyle = t.c),
                  b.beginPath(),
                  b.arc(n[0], n[1], t.s, 0, 7),
                  b.fill()));
            }
            for (let n of y) {
              let i = c(n.r, n.a - a, 0);
              if (i[2] > 0 !== e) continue;
              let o = w * 0.06 * n.s * (1 - t * 0.35);
              ((b.globalAlpha = 1 - Y(0.8, 1, t)),
                (b.fillStyle = n.c),
                b.beginPath());
              for (let e = 0; e <= 18; e++) {
                let t = (e / 18) * 6.283;
                b.lineTo(
                  i[0] + Math.cos(t) * o * (e % 2 ? 1.12 : 0.94),
                  i[1] + Math.sin(t) * o * (e % 2 ? 1.12 : 0.94),
                );
              }
              (b.fill(),
                lf(
                  b,
                  i[0],
                  i[1] - o * 0.1,
                  o * 0.38,
                  r ? `happy` : `awake`,
                  C + n.a,
                ),
                (b.globalAlpha = 1));
            }
          };
        if (
          (l(!1),
          A > 4 && ch(b, E, D, A, uh(-150) + a, C, { melt: 1, mood: `sleep` }),
          l(!0),
          n && !r && pf(e, [E, D + 26], [E, D], i ? 0.7 : 1),
          n && r)
        ) {
          b.strokeStyle = `#fff`;
          for (let e = 0; e < 3; e++) {
            let t = 1 - ((C * 0.8 + e / 3) % 1);
            ((b.globalAlpha = (1 - t) * 0.6),
              (b.lineWidth = 3),
              b.beginPath(),
              b.arc(E, D, w * O * (0.3 + t * 0.9), 0, 7),
              b.stroke());
          }
          b.globalAlpha = 1;
        }
      }
      (u && mf(b, u, E, Math.max(98, S * 0.13), 28, `#ffd23f`, `#3b2a00`),
        o > 0 &&
          ((b.fillStyle = `rgba(255,246,214,${o})`),
          b.fillRect(0, 0, x, e.h),
          (o = Math.max(0, o - g * 1.3))));
    });
  return (
    ff(b, {
      down: () => {
        ((r = i = !0), n && W.squeak(), f && ((f = !1), g.done()));
      },
      up: () => (r = !1),
    }),
    {
      show: (e) => (u = z(`born.ages`)[e]),
      async gather() {
        ((n = !0), await h.wait);
      },
      async nextAge() {
        ((g = X()), (f = !0), await g.wait);
        let t = og[++d];
        ((p = 1), W.pop(), W.note(d * 2), (u = z(`born.ages`)[d]));
        let n = l;
        for (let e of m) e.gone = b.t;
        ((m = [
          ...m,
          ...t.riders.map(([e, t, n, r], i) => ({
            icon: e,
            lat: t,
            lon: n,
            size: r,
            born: b.t + 0.3 + i * 0.12,
          })),
        ]),
          await e.scope.tween(
            n === t.melt ? 1200 : 2600,
            (e) => (l = F(n + (t.melt - n) * e, 0, 1)),
          ));
      },
    }
  );
}

var cg = -1.75;

var lg = -0.05;

var ug = [
  { r: 1, fill: `#8a5a44`, edge: `#6d4433` },
  { r: 0.92, fill: `#ff6d4a`, edge: `#e24a35` },
  { r: 0.6, fill: `#ffb52e`, edge: `#f08a1d` },
  { r: 0.3, fill: `#fff0bd`, edge: `#ffd673` },
];

function dg(e, t) {
  (e.beginPath(), e.moveTo(0, 0), e.arc(0, 0, t, cg, lg), e.closePath());
}

function fg(e) {
  let t = uh(-150) - 1.4,
    n = 0.7,
    r = 0,
    i = 0,
    a = 0,
    o = !1,
    s = X(),
    c = 0,
    l = [],
    u = [],
    d = null,
    f = df(e, (e, s) => {
      let { g: f, w: p, sh: m, t: h } = e;
      ng(e, 1, h * 0.004);
      let g = Math.min(p * 0.36, m * 0.36),
        _ = p / 2 + Math.sin(h * 70) * c * 9,
        v = m * 0.54;
      if (
        ((c = Math.max(0, c - s * 3)),
        (t += s * n),
        (i = Math.min(1, i + s * 3.2)),
        ch(f, _, v, g, t, h, { mood: r && !a ? `wow` : n ? void 0 : `awake` }),
        r && a < 1)
      ) {
        (f.save(), f.translate(_, v));
        let e = 1 - a;
        a && (dg(f, g * 1.01), (f.globalAlpha = e));
        for (let t = 0; t <= r; t++) {
          let n = ug[t],
            a = t === r ? Y(0, 1, i) : 1;
          if (t === r && a === 0) continue;
          (f.save(), f.scale(g, g), dg(f, n.r));
          let o = f.createRadialGradient(
            0,
            0,
            (ug[t + 1]?.r ?? 0) * 0.8,
            0,
            0,
            n.r,
          );
          if (
            (o.addColorStop(0, n.fill),
            o.addColorStop(1, n.edge),
            (f.globalAlpha = e * a),
            (f.fillStyle = o),
            f.fill(),
            t === 1 || t === 2)
          ) {
            f.clip();
            let e = t === r ? 0.05 : ug[t + 1].r;
            for (let r = 0; r < 16; r++) {
              let i = e + (n.r - e) * (0.12 + ((r * 0.37) % 0.8)),
                a =
                  cg +
                  ((((r * 0.618 + h * (t === 2 ? 0.07 : 0.015)) % 1) + 1) % 1) *
                    1.7;
              ((f.fillStyle =
                t === 1
                  ? r % 2
                    ? `rgba(255,190,110,.6)`
                    : `rgba(180,40,40,.35)`
                  : `rgba(255,240,150,.7)`),
                f.beginPath(),
                f.ellipse(
                  Math.cos(a) * i,
                  Math.sin(a) * i,
                  t === 1 ? 0.034 : 0.05,
                  0.022,
                  a + 1.57,
                  0,
                  7,
                ),
                f.fill());
            }
          }
          f.restore();
        }
        ((f.globalAlpha = e),
          (f.strokeStyle = `#fff`),
          (f.lineWidth = 5),
          (f.lineJoin = `round`),
          dg(f, g),
          f.stroke());
        let t = -0.9;
        if (
          (r === 1 &&
            lf(
              f,
              Math.cos(t) * g * 0.52,
              Math.sin(t) * g * 0.52,
              g * 0.12,
              `dizzy`,
              h,
            ),
          r === 2 &&
            lf(
              f,
              Math.cos(t) * g * 0.33,
              Math.sin(t) * g * 0.33,
              g * 0.085,
              `happy`,
              h,
            ),
          r === 3)
        ) {
          let t = g * 0.3 * (1 + Math.sin(h * 2.2) * 0.025) * Y(0, 1, i),
            n = f.createRadialGradient(t * 0.3, -t * 0.4, t * 0.1, 0, 0, t);
          (n.addColorStop(0, `#fffdf0`),
            n.addColorStop(0.6, `#ffe9a6`),
            n.addColorStop(1, `#eebb55`),
            (f.fillStyle = n),
            f.beginPath(),
            f.arc(0, 0, t, 0, 7),
            f.fill(),
            lf(f, 0, -t * 0.08, t * 0.42, `sleep`, h),
            (f.fillStyle = `#fff`));
          for (let t of [0, 0.5]) {
            let n = (h * 0.5 + t) % 1;
            ((f.globalAlpha = e * (1 - n)),
              (f.font = `${g * (0.09 + n * 0.07)}px ${ea()}`),
              f.fillText(`z`, g * (0.3 + n * 0.16), -g * (0.25 + n * 0.26)));
          }
        }
        f.restore();
      }
      if (d) {
        d.t += s;
        let e = d.t;
        if (e > 1.5) d = null;
        else {
          let t = -0.9,
            n = ug[d.d];
          (f.save(),
            f.translate(
              _ + Math.cos(t) * e * p * 0.5,
              v + Math.sin(t) * e * m * 0.75 + e * e * m * 0.25,
            ),
            f.translate(Math.cos(t) * g * 0.7, Math.sin(t) * g * 0.7),
            f.rotate(e * 4),
            f.scale(1 - e * 0.4, 1 - e * 0.4),
            f.translate(-Math.cos(t) * g * 0.7, -Math.sin(t) * g * 0.7),
            (f.globalAlpha = F((1.5 - e) * 2, 0, 1)),
            dg(f, g * n.r),
            (f.fillStyle = d.d ? n.edge : `#6fd267`),
            f.fill(),
            dg(f, g * n.r * 0.9),
            (f.fillStyle = n.fill),
            f.fill(),
            dg(f, g * n.r * (d.d ? 0.62 : 0.84)),
            (f.fillStyle = ug[d.d + 1].fill),
            f.fill(),
            dg(f, g * n.r),
            (f.lineWidth = 5),
            (f.strokeStyle = `#fff`),
            f.stroke(),
            f.restore());
        }
      }
      for (let e of u)
        ((e.vy += 900 * s),
          (e.x += e.vx * s),
          (e.y += e.vy * s),
          (e.a -= s * 0.9),
          e.a <= 0 ||
            ((f.globalAlpha = Math.min(1, e.a * 2)),
            (f.fillStyle = e.c),
            f.beginPath(),
            f.arc(e.x, e.y, e.s, 0, 7),
            f.fill()));
      if (
        ((f.globalAlpha = 1),
        (l = l.filter((e) => h - e.t < 0.16)),
        l.length > 1)
      ) {
        f.lineCap = `round`;
        for (let e = 1; e < l.length; e++)
          ((f.strokeStyle = `#fff`),
            (f.lineWidth = (e / l.length) * 13),
            f.beginPath(),
            f.moveTo(l[e - 1].x, l[e - 1].y),
            f.lineTo(l[e].x, l[e].y),
            f.stroke());
      }
      if (o) {
        let t = g * ug[r].r,
          n = (e, n) => [_ + Math.cos(e) * t * n, v + Math.sin(e) * t * n],
          i = n(cg, 1.12),
          a = n(lg, 1.12);
        (f.setLineDash([12, 12]),
          (f.lineDashOffset = -h * 40),
          (f.lineWidth = 5),
          (f.strokeStyle = `#ffe14d`),
          f.beginPath(),
          f.moveTo(...i),
          f.lineTo(...a),
          f.stroke(),
          f.setLineDash([]),
          pf(e, i, a));
      }
    }),
    p = (e, t) => {
      if (!o) return;
      ((o = !1), (d = { t: 0, d: r }));
      let n = ug[r + 1].fill;
      (r++, (i = 0), (c = 1), W.slice(), W.note(r * 2));
      for (let r = 0; r < 26; r++)
        u.push({
          x: e,
          y: t,
          vx: (Math.random() - 0.3) * 620,
          vy: -Math.random() * 560,
          s: 3 + Math.random() * 8,
          c: r % 3 ? n : `#fff`,
          a: 1.1,
        });
      (u.length > 90 && u.splice(0, 26), s.done());
    };
  return (
    ff(f, {
      down: (e) => (l = [{ x: e.x, y: e.y, t: f.t }]),
      move: (e) => {
        l.push({ x: e.x, y: e.y, t: f.t });
        let t = Math.min(f.w * 0.36, f.sh * 0.36);
        e.far > t * 0.5 &&
          Math.hypot(e.x - f.w / 2, e.y - f.sh * 0.54) < t * 1.1 &&
          p(e.x, e.y);
      },
    }),
    {
      async pause() {
        let r = uh(-150) - 0.75,
          i = t % (Math.PI * 2),
          a = r + Math.ceil((i + 0.4 - r) / (Math.PI * 2)) * Math.PI * 2;
        ((n = 0),
          await e.scope.tween(
            Math.max(700, (a - i) * 420),
            (e) => (t = i + (a - i) * (1 - (1 - e) ** 2)),
          ));
      },
      async cut() {
        ((s = X()), (o = !0), await s.wait, await e.scope.wait(900));
      },
      async close() {
        (W.pop(),
          await e.scope.tween(700, (e) => (a = e)),
          (n = 0.9),
          W.sparkle());
      },
    }
  );
}

var pg = [`#ff6b9a`, `#ffd23f`, `#4cc9f0`, `#ff6b9a`, `#ffd23f`, `#4cc9f0`];

function mg(e, t, n, r, i, a) {
  let o = -t * 1.45;
  ((e.fillStyle = `#c98a4b`),
    e.beginPath(),
    e.roundRect(-t * 0.09, o - t * 0.62, t * 0.18, t * 0.7, t * 0.09),
    e.fill(),
    e.beginPath(),
    e.arc(0, o - t * 0.62, t * 0.16, 0, 7),
    e.fill());
  let s = new Path2D();
  (s.moveTo(-t, o),
    s.bezierCurveTo(-t * 0.98, o + t * 0.8, -t * 0.3, -t * 0.35, 0, 0),
    s.bezierCurveTo(t * 0.3, -t * 0.35, t * 0.98, o + t * 0.8, t, o),
    s.closePath());
  let c = e.createLinearGradient(-t, 0, t, 0);
  (c.addColorStop(0, `#e39a55`),
    c.addColorStop(0.35, `#ffd9a0`),
    c.addColorStop(1, `#cf8240`),
    (e.fillStyle = c),
    e.fill(s),
    e.save(),
    e.translate(0, o),
    e.scale(1, 0.27),
    pg.forEach((r, i) => {
      ((e.fillStyle = r),
        e.beginPath(),
        e.moveTo(0, 0),
        e.arc(
          0,
          0,
          t,
          n + (i * Math.PI) / 3,
          n + ((i + 1) * Math.PI) / 3 + 0.02,
        ),
        e.fill());
    }),
    (e.lineWidth = t * 0.09),
    (e.strokeStyle = `#fff2da`),
    e.beginPath(),
    e.arc(0, 0, t, 0, 7),
    e.stroke(),
    e.restore(),
    (e.fillStyle = `#c98a4b`),
    e.fillRect(-t * 0.09, o - t * 0.3, t * 0.18, t * 0.3),
    lf(e, 0, o + t * 0.55, t * 0.3, i, a),
    (e.strokeStyle = `rgba(255,255,255,${F((r - 2) / 8, 0, 1) * 0.9})`),
    (e.lineWidth = t * 0.05),
    (e.lineCap = `round`));
  for (let r of [0, 2.1, 4.2])
    (e.beginPath(),
      e.ellipse(0, o + t * 0.12, t * 1.28, t * 0.36, 0, n + r, n + r + 0.9),
      e.stroke());
}

function hg(e, t, n, r, i, a, o) {
  (e.save(),
    e.translate(t, n + Math.sin(a * (o ? 26 : 3)) * r * 0.06),
    (e.strokeStyle = `#6b3fa8`),
    (e.lineWidth = r * 0.3),
    (e.lineCap = `round`));
  for (let t of [-0.25, 0.3])
    (e.beginPath(),
      e.moveTo(i * r * 0.5, t * r),
      e.lineTo(
        i * r * 1.25,
        t * r - r * 0.2 + (o ? 0 : Math.sin(a * 8 + t * 9) * r * 0.4),
      ),
      e.stroke());
  ((e.fillStyle = `#8d5bd0`),
    e.beginPath(),
    e.ellipse(0, 0, r * 0.85, r * 0.78, 0, 0, 7),
    e.fill(),
    e.beginPath(),
    e.arc(-r * 0.4, -r * 0.7, r * 0.2, 0, 7),
    e.arc(r * 0.4, -r * 0.7, r * 0.2, 0, 7),
    e.fill(),
    lf(e, i * r * 0.12, -r * 0.1, r * 0.33, o ? `happy` : `awake`, a),
    e.restore());
}

function gg(e) {
  let t = z(`born.days`),
    n = 0,
    r = 0.4,
    i = 0,
    a = 0,
    o = !1,
    s = X(),
    c = X(),
    l = -1,
    u = 0,
    d = 0,
    f = 0,
    p = df(e, (e, s) => {
      let { g: p, w: m, h, sh: g, t: _ } = e;
      ((r += i * s),
        !o && i > 0 && n === 0 && (f += s),
        n < 0.5 && (i = Math.max(0, i - s * (1.5 + f * 0.35 + i * 0.1))));
      let v = n < 0.5 && !o && i > 0 ? 1 - F(i / 7, 0, 1) : 0;
      ((u += s * (2 + i * 0.5)),
        n === 0 &&
          !o &&
          i < 0.7 &&
          a < 1 &&
          (a === 0 && W.boing(),
          (a = Math.min(1, a + s * 2.4)) === 1 && c.done()),
        i > 0.5 &&
          Math.floor(r / 3.14) > d &&
          ((d = Math.floor(r / 3.14)), n < 0.5 && W.blip()),
        ng(e));
      let y = Math.min(m, g * 1.3),
        b = y * 0.15,
        x = n * n * h * 1.25,
        S = g * 0.76,
        C = hf(S, g * 0.72, n) + (n === 1 ? Math.sin(_ * 1.3) * 7 : 0);
      if (n < 1) {
        (p.save(),
          p.translate(0, x),
          (p.fillStyle = `#ffe0b0`),
          p.fillRect(0, -10, m, h + 20),
          (p.fillStyle = `#ffd397`));
        for (let e = 0; e < 9; e++)
          e % 2 && p.fillRect((e * m) / 9, 0, m / 9, h);
        let e = m * 0.82,
          t = g * 0.38,
          n = y * 0.13;
        ((p.fillStyle = `#fff`),
          p.beginPath(),
          p.roundRect(e - n * 1.12, t - n * 1.12, n * 2.24, n * 2.24, n * 0.3),
          p.fill(),
          (p.fillStyle = `#8fdcff`),
          p.beginPath(),
          p.roundRect(e - n, t - n, n * 2, n * 2, n * 0.22),
          p.fill(),
          (p.fillStyle = `#fff`),
          p.fillRect(e - n * 0.06, t - n, n * 0.12, n * 2),
          p.fillRect(e - n, t - n * 0.06, n * 2, n * 0.12),
          (p.fillStyle = `#b9743c`),
          p.beginPath(),
          p.ellipse(m / 2, S + g * 0.045, m * 0.62, g * 0.13, 0, 0, 7),
          p.fill(),
          p.fillRect(-m * 0.12, S + g * 0.045, m * 1.24, h),
          (p.fillStyle = `#e09a58`),
          p.beginPath(),
          p.ellipse(m / 2, S + g * 0.02, m * 0.62, g * 0.13, 0, 0, 7),
          p.fill(),
          (p.strokeStyle = `rgba(255,255,255,.22)`),
          (p.lineWidth = 4));
        for (let e of [0.5, 0.36, 0.2])
          (p.beginPath(),
            p.ellipse(
              m / 2,
              S + g * 0.02,
              m * e,
              g * 0.13 * (e / 0.62),
              0,
              0.3,
              2.6,
            ),
            p.stroke());
        ((p.fillStyle = `rgba(70,30,20,.25)`),
          p.beginPath(),
          p.ellipse(
            m / 2 + a * b * 0.15,
            S + 4,
            b * (0.5 + a * 0.7),
            b * 0.14,
            0,
            0,
            7,
          ),
          p.fill(),
          p.restore());
      }
      let w = Y(0.7, 2, f);
      (w > 0 &&
        n < 1 &&
        [
          [-1.05, -0.3, 1],
          [1.05, -0.3, -1],
          [-1.5, -1.2, 1],
          [1.5, -1.2, -1],
        ].forEach(([e, t, r], i) => {
          let o = hf(3.4, 1, Y(0, 1, w * 1.4 - i * 0.1));
          hg(
            p,
            m / 2 + e * b * o,
            S + t * b + x,
            b * 0.36,
            r,
            _ + i,
            n === 0 && a < 0.5,
          );
        }),
        p.save(),
        p.translate(
          m / 2 + Math.sin(u) * v * b * 0.12 - Y(0, 1, a) * (1 - n) * b * 0.75,
          C - b * 0.06 * a,
        ),
        p.rotate(
          Math.sin(u) * v * 0.3 * (1 - a) +
            Y(0, 1, a) * 1.02 * (1 - n) +
            (n > 0 ? 0.12 * n : 0),
        ),
        mg(
          p,
          b,
          r,
          i,
          a > 0.4 && n < 0.6 ? `dizzy` : i > 2 ? `happy` : `awake`,
          _,
        ),
        p.restore(),
        l >= 0 &&
          mf(
            p,
            t[Math.min(t.length - 1, Math.floor(l * t.length))],
            m / 2,
            Math.max(m < 700 ? 200 : 100, g * 0.16),
            30,
            `#ffd23f`,
            `#3b2a00`,
          ),
        o &&
          pf(
            e,
            [m / 2 - b * 1.5, C - b * 1.2],
            [m / 2 + b * 1.5, C - b * 1.2],
          ));
    }),
    m = (e) => {
      o && ((o = !1), (i = F(e, 11, 20)), W.whirl(), s.done());
    };
  ff(p, {
    move: (e) => e.far > 46 && m(9 + Math.abs(e.dx) * 0.5),
    up: (e) =>
      e.far < 12 &&
      Math.hypot(e.x - p.w / 2, e.y - p.sh * 0.55) < p.sh * 0.4 &&
      m(12),
  });
  let h = async () => {
    ((s = X()), (o = !0), await s.wait);
  };
  return {
    async table() {
      await h();
    },
    fell: () => c.wait,
    async lift() {
      (W.whoosh(),
        (i = 0),
        await e.scope.tween(2400, (e) => (n = Y(0, 1, e))),
        (a = 0));
    },
    swipe: h,
    async years() {
      let n = -1;
      await e.scope.tween(6600, (e) => {
        l = Math.min(0.999, e);
        let r = Math.floor(l * t.length);
        r > n && W.note((n = r));
      });
    },
  };
}

var _g = 0.62;

var e_ = [`#ff6b9a`, `#ffd23f`, `#4cc9f0`, `#3ddc84`];

function t_(e, t, n, r, i, a) {
  (e.save(),
    e.translate(t, n),
    (e.strokeStyle = `#fff`),
    (e.lineWidth = r * 0.1),
    (e.lineCap = `round`),
    e.beginPath(),
    e.moveTo(0, 0),
    e.lineTo(0, r * 1.75),
    e.stroke(),
    e.rotate(i));
  for (let t = 0; t < 4; t++)
    (e.rotate(Math.PI / 2),
      (e.fillStyle = e_[t]),
      e.beginPath(),
      e.moveTo(0, 0),
      e.quadraticCurveTo(r * 0.1, -r * 0.9, r * 0.95, -r * 0.85),
      e.quadraticCurveTo(r * 0.75, -r * 0.3, 0, 0),
      e.fill(),
      (e.fillStyle = `rgba(255,255,255,.35)`),
      e.beginPath(),
      e.moveTo(0, 0),
      e.quadraticCurveTo(r * 0.45, -r * 0.45, r * 0.95, -r * 0.85),
      e.quadraticCurveTo(r * 0.75, -r * 0.3, 0, 0),
      e.fill());
  if ((e.restore(), a > 0)) {
    ((e.strokeStyle = `rgba(255,255,255,${a * 0.45})`),
      (e.lineWidth = r * 0.06));
    for (let a of [0, 2.1, 4.2])
      (e.beginPath(), e.arc(t, n, r * 1.35, i + a, i + a + 1), e.stroke());
  }
  ((e.fillStyle = `#fff`),
    e.beginPath(),
    e.arc(t, n, r * 0.26, 0, 7),
    e.fill());
}

function n_(e, t, n, r, i, a) {
  (e.save(),
    e.translate(t, n),
    (e.strokeStyle = `rgba(255,255,255,.85)`),
    (e.lineCap = `round`),
    (e.lineWidth = r * 0.24));
  for (let [t, n] of [
    [-0.35, 2.1],
    [0.1, 2.8],
    [0.5, 1.9],
  ])
    (e.beginPath(),
      e.moveTo(-r * 0.4, t * r),
      e.quadraticCurveTo(
        -r * n * 0.6,
        t * r + Math.sin(i * 5 + t * 4) * r * 0.25,
        -r * n,
        t * r,
      ),
      e.stroke());
  e.fillStyle = `#fff`;
  for (let [t, n, i] of [
    [0, 0, 0.85],
    [0.6, 0.15, 0.6],
    [-0.5, 0.2, 0.6],
  ])
    (e.beginPath(), e.arc(t * r, n * r, i * r, 0, 7), e.fill());
  (a &&
    ((e.lineWidth = r * 0.26),
    (e.strokeStyle = `#fff`),
    e.beginPath(),
    e.moveTo(r * 0.8, 0),
    e.lineTo(r * 1.35, -r * (0.7 + Math.sin(i * 9) * 0.35)),
    e.stroke()),
    lf(e, r * 0.18, -r * 0.05, r * 0.32, a ? `wow` : `happy`, i),
    e.restore());
}

function r_(e) {
  let t = 0,
    n = 0,
    r = 0,
    i = 7,
    a = uh(-190),
    o = !1,
    s = !1,
    c = 0,
    l = 0,
    u = X(),
    d = X(),
    f = Array.from({ length: 18 }, (e, t) => ({
      x: (t * 0.37) % 1,
      up: (t / 18) ** 1.5 * _g - 0.02,
      s: 0.75 + ((t * 7) % 5) / 9,
      v: 0.1 + ((t * 3) % 7) / 50,
      y: ((t * 13) % 9) / 9 - 0.5,
    })),
    p = df(e, (e, c) => {
      let { g: p, w: m, h, sh: g, t: _ } = e;
      t += (n - t) * Math.min(1, c * 5);
      let v = F(1 - t / _g, 0, 1);
      ((i += (v * 9 - i) * Math.min(1, c * (v > 0 ? 2 : 0.9))),
        v === 0 && (i = Math.max(0, i - c * 0.7)),
        (r += i * c),
        t > 0.985 && (u.done(), i < 0.02 && (l += c), l > 0.5 && d.done()));
      let y = p.createLinearGradient(0, 0, 0, h);
      (y.addColorStop(0, `#4aa8f2`),
        y.addColorStop(1, `#c9ecff`),
        (p.fillStyle = y),
        p.fillRect(0, 0, m, h),
        ng(e, Y(0.22, 0.75, t)));
      let b = Math.min(m, g * 1.25),
        x = b * 0.23 * 16 ** (1 - Y(0, 1, t)),
        S = hf(g * 0.8, g * 0.54, t) + x;
      a += c * 0.62 * t * t;
      let C = 1 - Y(0.3, 0.6, t);
      if ((t > 0.25 && ch(p, m / 2, S, x, a, _), C > 0)) {
        p.globalAlpha = C;
        let e = x / (b * 0.23 * 16);
        ((p.fillStyle = `#7ed56f`),
          p.beginPath(),
          p.arc(m / 2, S, x, 0, 7),
          p.fill(),
          (p.fillStyle = `#6ac45f`),
          p.beginPath(),
          p.arc(m / 2, S + 60 * e, x, 0, 7),
          p.fill());
        for (let [t, n, r] of [
          [-0.42, `🌳`, 110],
          [-0.3, `🏠`, 92],
          [-0.2, `🌷`, 40],
          [0.16, `🐑`, 54],
          [0.3, `🌳`, 96],
          [0.38, `🌼`, 40],
          [0.46, `🌲`, 120],
        ]) {
          let i = (t * m) / (b * 0.23 * 16);
          (p.save(),
            p.translate(m / 2 + Math.sin(i) * x, S - Math.cos(i) * x + 6 * e),
            p.rotate(i),
            uf(p, n, ((r * Math.max(2, b / 5)) / 200) * e * 1.4),
            p.restore());
        }
        p.globalAlpha = 1;
      }
      let w = hf(g * 0.42, g * 0.26, t);
      for (let [e, n] of f.entries()) {
        n.x = (n.x + n.v * c) % 1.3;
        let r = w + (t - n.up) * g * 1.9 + n.y * g * 0.3;
        r < -60 ||
          r > h + 60 ||
          ((p.globalAlpha = 0.95 * (1 - Y(0.74, 0.9199999999999999, t))),
          n_(p, (n.x - 0.15) * m, r, b * 0.03 * n.s, _ + e, t > n.up + 0.1));
      }
      p.globalAlpha = 1;
      let T = b * 0.09;
      (t_(p, m / 2, w, T, r, F((i - 2) / 6, 0, 1)),
        t > 0.04 &&
          mf(
            p,
            z(`wind.height`, { n: Math.round((120 ** (t / _g) - 1) / 1.19) }),
            Math.min(m - 78, m / 2 + T * 1.2 + 76),
            w + T * 1.55,
            18,
            `rgba(20,14,70,.55)`,
            `#fff`,
          ),
        o && !s && pf(e, [m / 2, w + T * 1.6], [m / 2, w - T * 0.8]));
    }),
    m = (e) => {
      if (!o) return;
      ((n = F(n + e, 0, 1)), (s = !0));
      let t = Math.floor(n * 9);
      (t > c && W.note(t - 1),
        (c = Math.max(c, t)),
        n > 0.97 && ((n = 1), (o = !1)));
    };
  return (
    ff(p, {
      move: (e) => m(-e.dy / (p.sh * 1.15)),
      up: (e) => e.far < 12 && m(0.14),
    }),
    {
      async lift() {
        ((o = !0), await u.wait);
      },
      still: () => d.wait,
    }
  );
}

var i_ = (e) => e[Math.floor(Math.random() * e.length)];

function a_(e, t) {
  return e < -58
    ? `🐧`
    : th(e, t)
      ? e > 62
        ? i_([`🐻‍❄️`, `⛄`])
        : e < -10 && t > 110
          ? `🦘`
          : i_(
              e > 12 && e < 33 && t > -18 && t < 58
                ? [`🐪`, `🌵`]
                : e < 15 && t > -20 && t < 52
                  ? [`🦁`, `🦒`, `🐘`]
                  : e > 20 && e < 45 && t > 90 && t < 125
                    ? [`🐼`, `🏯`, `🌳`]
                    : [`🌳`, `🏠`, `🌲`, `🌷`],
            )
      : i_([`🐳`, `⛵`, `🐬`, `🐙`]);
}

var o_ = {
  id: `why-earth-spins`,
  date: `2026-12-24`,
  emoji: `🌏`,
  thumb: hh,
  cover({ stage: e, scope: t }, n) {
    let r = n === `intro`,
      i = uh(-150) - 0.7,
      a = 0,
      o = 0,
      s = performance.now() / 1e3,
      c = [
        [`🐧`, -72, 60],
        [`🌳`, 45, -100],
        [`🐳`, 30, -175],
        [`🏠`, 34, 108],
        [`🦁`, 4, 24],
      ].map(([e, t, n], r) => ({
        icon: e,
        lat: t,
        lon: n,
        size: 0.2,
        born: s + 0.7 + r * 0.15,
      })),
      l = () => ({
        x: u.w / 2,
        y: u.sh * (r ? 0.63 : 0.55),
        r: Math.min(u.w * 0.39, u.sh * (r ? 0.315 : 0.36)),
      }),
      u = df({ stage: e, scope: t }, (e, t) => {
        ((a *= Math.exp(-t * 1.6)),
          (o = Math.max(0, o - t * 2.4)),
          (i += t * (0.42 + a)),
          ng(e, 1, e.t * 0.003));
        let n = l();
        ch(e.g, n.x, n.y, n.r * (1 + Math.sin(o * 6.28) * o * 0.05), i, e.t, {
          riders: c,
          mood: o > 0 ? `happy` : void 0,
        });
      });
    if (!r) return;
    let d = 0;
    ff(u, {
      move: (e) => {
        let t = l();
        e.far > 12 &&
          (a = Math.max(-6, Math.min(6, a * 0.7 + (e.dx / t.r) * 14)));
      },
      up: (e) => {
        let t = l(),
          n = e.far < 12 && hm((e.x - t.x) / t.r, (e.y - t.y) / t.r, i);
        n &&
          (c.push({ ...n, icon: a_(n.lat, n.lon), size: 0.21, born: u.t }),
          c.length > 40 && c.shift(),
          (o = 1),
          W.pop(),
          W.note(d++ % 10));
      },
    });
  },
  guesses: [
    {
      id: `wind`,
      icon: gh,
      correct: !1,
      async play(e) {
        let { owl: t } = e,
          n = r_(e),
          r = [
            { label: z(`wind.choices.go`), value: `go` },
            { label: z(`wind.choices.stop`), value: `stop` },
          ],
          i = await G(e, z(`wind.predict`), r);
        (t.say(z(`wind.go`)),
          await n.lift(),
          t.say(z(`wind.watch`)),
          await n.still(),
          await t.say(z(`wind.look`)),
          await q(e, r, `stop`, z(`wind.retry`)),
          await t.talk([K(i, `stop`), ...z(`wind.after`)]),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `engine`,
      icon: _h,
      correct: !1,
      async play(e) {
        let { owl: t } = e,
          n = fg(e),
          r = [
            { label: z(`engine.choices.yes`), value: `yes` },
            { label: z(`engine.choices.no`), value: `no` },
          ],
          i = await G(e, z(`engine.predict`), r);
        (t.say(z(`engine.pause`)),
          await n.pause(),
          t.say(z(`engine.cut1`)),
          await n.cut(),
          t.say(z(`engine.cut2`)),
          await n.cut(),
          t.say(z(`engine.cut3`)),
          await n.cut(),
          await t.say(z(`engine.look`)),
          await q(e, r, `no`, z(`engine.retry`)),
          await t.talk([K(i, `no`), ...z(`engine.after`)]),
          await t.waitTap(),
          await n.close(),
          await t.say(z(`engine.end`)),
          await e.next(H(`gotIt`)));
      },
    },
    {
      id: `born`,
      icon: eg,
      correct: !0,
      async play(e) {
        let { owl: t, scope: n } = e,
          r = gg(e),
          i = [
            { label: z(`born.choices.stop`), value: `stop` },
            { label: z(`born.choices.go`), value: `go` },
          ];
        (t.say(z(`born.top`)),
          await r.table(),
          await n.wait(500),
          t.say(z(`born.grab`)),
          await r.fell(),
          await t.talk(z(`born.fell`)),
          await r.lift());
        let a = await G(e, [z(`born.predict`)], i);
        (t.say(z(`born.swipe`)),
          await r.swipe(),
          t.say(z(`born.faster`)),
          await r.years(),
          await t.say(z(`born.look`)),
          await q(e, i, `go`, z(`born.retry`)),
          await t.talk([K(a, `go`), ...z(`born.after`)]),
          await e.next(z(`born.back`)),
          W.whoosh(),
          (e.stage.innerHTML = ``));
        let o = sg(e);
        (o.show(0),
          await t.talk(z(`born.dust`)),
          await t.waitTap(),
          t.say(z(`born.hold`)),
          await o.gather(),
          await n.wait(900),
          await t.talk(z(`born.baby`)),
          await t.waitTap(),
          t.say(z(`born.age1`)),
          await o.nextAge(),
          t.say(z(`born.age2`)),
          await o.nextAge(),
          t.say(z(`born.age3`)),
          await o.nextAge(),
          await t.talk(z(`born.today`)),
          await e.next(H(`foundIt`)));
      },
    },
  ],
  badge: `🌏`,
};

export { o_ as earthLesson };
