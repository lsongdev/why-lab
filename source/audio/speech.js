// Reorganized from the original local reference build; see source/README.md.
import { currentLanguage as mi, hi } from "../locales/index.js";
import { i18n as N } from "../vendor/i18next.js";
import { da, ca } from "./effects.js";

var pa = 24e3;

var ma = `idle`;

var ha = null;

var ga = 0;

var _a = new Map();
var initTimer = null;
const setEngine = (engine) => { document.documentElement.dataset.ttsEngine = engine; };

var eo = () => ma;

function to() {
  if (ma === `idle`) {
    ma = `loading`;
    setEngine("mili-loading");
    initTimer = setTimeout(no, 20000);
    try {
      ha = new Worker(
        new URL("./tts-worker.js", import.meta.url),
        { type: `module` },
      );
    } catch {
      return no();
    }
    ((ha.onerror = no),
      (ha.onmessage = ({ data: e }) => {
        e === `failed`
          ? no()
          : e === `ready`
            ? (clearTimeout(initTimer), ma = `ready`, setEngine("mili-ready"))
            : (_a.get(e.id)?.(e.audio), _a.delete(e.id));
      }));
  }
}

function no() {
  clearTimeout(initTimer);
  setEngine("system-fallback");
  ((ma = `failed`),
    ha?.terminate(),
    (ha = null),
    _a.forEach((e) => e(null)),
    _a.clear());
}

function ro(e) {
  return new Promise((t) => {
    if (!ha) return t(null);
    (_a.set(++ga, t), ha.postMessage({ id: ga, text: e }));
  });
}

var io =
  typeof window < `u` && `speechSynthesis` in window
    ? window.speechSynthesis
    : null;

var ao = {
  zh: [
    /xiaoxiao/i,
    /xiaoyi/i,
    /google.*(普通话|mandarin)/i,
    /tingting.*(premium|enhanced|高级|优化)/i,
    /tingting|婷婷/i,
    /yu-?shu|语舒/i,
    /lili|莉莉/i,
  ],
  en: [
    /\b(ana|aria|jenny)\b.*natural/i,
    /google us english/i,
    /(ava|zoe|samantha|allison).*(premium|enhanced)/i,
    /samantha/i,
    /\b(ava|allison|zira)\b/i,
  ],
};

var oo = null;

function so() {
  if (!io) return;
  let e = io.getVoices(),
    t = e.filter(
      (e) => /^zh[-_](CN|Hans)/i.test(e.lang) || /^cmn/i.test(e.lang),
    ),
    n =
      mi() === `en`
        ? e.filter((e) => /^en[-_]US/i.test(e.lang))
        : t.length
          ? t
          : e.filter((e) => /^zh/i.test(e.lang));
  for (let e of ao[mi()]) {
    let t = n.find((t) => e.test(t.name));
    if (t) return void (oo = t);
  }
  oo = mi() === `en` ? null : (n[0] ?? null);
}

io &&
  (so(),
  io.addEventListener?.(`voiceschanged`, so),
  N.on(`languageChanged`, so));

function co(e) {
  return e
    .replace(
      /[\p{Extended_Pictographic}\u{FE0F}\u{200B}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu,
      ``,
    )
    .replace(/[▶↩～~]/g, ``)
    .replace(/°/g, mi() === `zh` ? `度` : ` degrees`)
    .trim();
}

var lo = null;

var uo =
  !(`userActivation` in navigator) || navigator.userActivation.hasBeenActive;

var fo = 0;

var mo = () => mi() === `zh` && eo() !== `failed`;

function ho() {
  mo() && !da() && to();
}

function go(e, t) {
  return new Promise((n) => {
    let r = co(e.text);
    if (!r || !io) return n();
    setEngine(mi() === "zh" ? "system-fallback" : "system");
    let i = new SpeechSynthesisUtterance(r);
    ((i.lang = oo?.lang ?? hi()),
      oo && (i.voice = oo),
      (i.rate = 0.95),
      (i.pitch = 1.15),
      (i.onstart = () => t === fo && e.el?.classList.add(`speaking`)),
      (i.onend = i.onerror =
        () => {
          (e.el?.classList.remove(`speaking`), n());
        }),
      io.speak(i));
  });
}

var _o = null;

var es = Promise.resolve();

function ts(e, t) {
  return new Promise((n) => {
    let r = ca();
    if (!r || !e.length) return n();
    setEngine("mili");
    let i = r.createBuffer(1, e.length, pa);
    i.copyToChannel(e, 0);
    let a = (_o = r.createBufferSource());
    ((a.buffer = i),
      a.connect(r.destination),
      (a.onended = () => {
        (t?.classList.remove(`speaking`), n());
      }),
      t?.classList.add(`speaking`),
      a.start());
  });
}

function ns(e, t) {
  let n = co(e.text);
  if (!n) return;
  let r = ro(n);
  es = es.then(async () => {
    let n = await r;
    t === fo && (await (n ? ts(n, e.el) : go(e, t)));
  });
}

var rs = null;

function is(e) {
  (rs ??= mo()) || io?.resume();
  if (rs) ca();
  for (let t of e) rs ? ns(t, fo) : go(t, fo);
}

function as() {
  (fo++,
    (rs = lo = null),
    (es = Promise.resolve()),
    _a.size && ha?.postMessage(`cancel`),
    _a.forEach(resolve => resolve(null)),
    _a.clear(),
    _o?.stop(),
    (_o = null),
    io?.cancel(),
    document
      .querySelectorAll(`.speaking`)
      .forEach((e) => e.classList.remove(`speaking`)));
}

function os(e, t = {}) {
  if (!ss() || da()) return;
  ho();
  let n = typeof e == `string` ? [{ text: e }] : e;
  (t.queue || as(), uo ? is(n) : (lo = [...(t.queue && lo ? lo : []), ...n]));
}

var ss = () => !!io || mo();

var cs = [`click`, `touchend`, `keydown`];

function ls() {
  ((uo = !0),
    cs.forEach((e) => window.removeEventListener(e, ls, !0)),
    ca(),
    io?.speak(new SpeechSynthesisUtterance(` `)));
  let e = lo;
  ((lo = null), e && !da() && is(e));
}

uo || cs.forEach((e) => window.addEventListener(e, ls, !0));

var us = navigator.audioSession;

(us && (us.type = `playback`),
  N.on(`languageChanged`, ho),
  document.readyState === `complete`
    ? ho()
    : window.addEventListener(`load`, ho, { once: !0 }));

export { as, os, ss, ho };
