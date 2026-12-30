// Reorganized from the original local reference build; see source/README.md.
import { ta } from "../locales/index.js";

function na(e, t) {
  try {
    let n = localStorage.getItem(ta + e);
    return n ? JSON.parse(n) : t;
  } catch {
    return t;
  }
}

function ra(e, t) {
  try {
    localStorage.setItem(ta + e, JSON.stringify(t));
  } catch {}
}

var ia = (e) => na(`progress:${e}`, { tried: [], done: !1 });

var aa = (e, t) => ra(`progress:${e}`, t);

var oa = null;

var sa = na(`muted`, !1);

function ca() {
  if (sa) return null;
  if (!oa) {
    let e = window.AudioContext || window.webkitAudioContext;
    if (!e) return null;
    oa = new e();
  }
  return (oa.state !== `running` && oa.resume().catch(() => {}), oa);
}

function U(e, t, n = `sine`, r = 0.15, i = 0, a) {
  let o = ca();
  if (!o) return;
  let s = o.currentTime + i,
    c = o.createOscillator(),
    l = o.createGain();
  ((c.type = n),
    c.frequency.setValueAtTime(e, s),
    a && c.frequency.exponentialRampToValueAtTime(a, s + t),
    l.gain.setValueAtTime(1e-4, s),
    l.gain.exponentialRampToValueAtTime(r, s + 0.01),
    l.gain.exponentialRampToValueAtTime(1e-4, s + t),
    c.connect(l).connect(o.destination),
    c.start(s),
    c.stop(s + t + 0.05));
}

function la(e, t, n) {
  let r = ca();
  if (!r) return;
  let i = r.createBuffer(1, Math.ceil(r.sampleRate * e), r.sampleRate),
    a = i.getChannelData(0);
  for (let e = 0; e < a.length; e++)
    a[e] = (Math.random() * 2 - 1) * (1 - e / a.length) ** 2;
  let o = r.createBufferSource();
  o.buffer = i;
  let s = r.createBiquadFilter();
  ((s.type = `bandpass`), (s.frequency.value = t));
  let c = r.createGain();
  ((c.gain.value = n),
    o.connect(s).connect(c).connect(r.destination),
    o.start());
}

var ua = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];

var W = {
  note: (e) => {
    let t = ua[Math.min(e, ua.length - 1)];
    (U(t, 0.35, `triangle`, 0.15), U(t * 2, 0.5, `sine`, 0.05, 0.02));
  },
  squeak: () =>
    U(
      700 + Math.random() * 200,
      0.11,
      `sine`,
      0.13,
      0,
      1300 + Math.random() * 300,
    ),
  plop: () => U(620, 0.16, `sine`, 0.2, 0, 170),
  spray: () => la(0.32, 5200, 0.35),
  gulp: () => {
    (la(0.2, 900, 0.3), U(240, 0.2, `sine`, 0.2, 0, 620));
  },
  tap: () => U(620, 0.09, `triangle`, 0.14),
  blip: () => U(820 + Math.random() * 260, 0.035, `square`, 0.025),
  sparkle: () =>
    [1320, 1760, 2200].forEach((e, t) => U(e, 0.18, `sine`, 0.07, t * 0.05)),
  pop: () => U(380, 0.14, `sine`, 0.22, 0, 950),
  boing: () => U(320, 0.45, `triangle`, 0.18, 0, 110),
  clue: () =>
    [784, 988, 1319].forEach((e, t) => U(e, 0.2, `triangle`, 0.13, t * 0.09)),
  win: () =>
    [523, 659, 784, 1047, 1319].forEach((e, t) =>
      U(e, 0.26, `triangle`, 0.14, t * 0.11),
    ),
  whoosh: () => U(70, 2.2, `sawtooth`, 0.06, 0, 520),
  beep: () => [0, 0.12].forEach((e) => U(1760, 0.07, `square`, 0.045, e)),
  squeeze: () => U(260, 0.2, `sawtooth`, 0.07, 0, 90),
  slice: () => {
    (la(0.22, 6800, 0.4), U(1500, 0.14, `sine`, 0.08, 0, 420));
  },
  whirl: () => {
    (la(0.45, 1800, 0.22), U(300, 0.5, `triangle`, 0.1, 0, 900));
  },
  bell: () =>
    [0, 0.13].forEach((e) => {
      (U(2093, 0.5, `sine`, 0.09, e), U(3140, 0.35, `sine`, 0.045, e));
    }),
  chain: (e = 0) => U(300 + e * 500, 0.05, `triangle`, 0.09),
  flop: () => {
    (la(0.3, 420, 0.5), U(180, 0.22, `sine`, 0.2, 0, 70));
  },
  magnet: (e = 0) => {
    (U(110 + e * 60, 0.24, `triangle`, 0.22),
      U(1500 + e * 700, 0.05, `square`, 0.03));
  },
  breeze: (e = 1) => la(0.9 + e * 0.6, 420 + e * 500, 0.3 + e * 0.2),
  meow: () => {
    (U(560, 0.14, `triangle`, 0.1, 0, 820),
      U(820, 0.3, `triangle`, 0.1, 0.12, 470));
  },
};

var da = () => sa;

function fa(e) {
  ((sa = e), ra(`muted`, e));
}

export { da, ca, W as soundEffects, ia, fa, aa };
