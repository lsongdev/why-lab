// Reorganized from the original local reference build; see source/README.md.
import { currentLanguage as mi, hi } from "../locales/index.js";
import { i18n as N } from "../vendor/i18next.js";
import { da, ca } from "./effects.js";
import { prefersMediaAudio, unlockMedia, playMedia, stopMedia } from "./media.js";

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

var uo = navigator.userActivation?.hasBeenActive === true;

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

async function ts(e, t, generation) {
  const r = ca();
  if (!r || !e.length || generation !== fo) return false;
  // Safari can suspend/interrupt the context when entering from a direct URL,
  // switching tabs or returning from another audio session.
  if (r.state !== "running") {
    await Promise.race([
      r.resume().catch(() => {}),
      new Promise(resolve => setTimeout(resolve, 1500)),
    ]);
  }
  if (generation !== fo) return true;
  if (r.state !== "running") {
    setEngine("mili-blocked");
    return false;
  }
  return new Promise((n) => {
    setEngine("mili");
    let i = r.createBuffer(1, e.length, pa);
    i.copyToChannel(e, 0);
    let a = (_o = r.createBufferSource());
    ((a.buffer = i),
      a.connect(r.destination),
      (a.onended = () => {
        (t?.classList.remove(`speaking`), n(true));
      }),
      t?.classList.add(`speaking`));
    try { a.start(); } catch { t?.classList.remove("speaking"); n(false); }
  });
}

function ns(e, t) {
  let n = co(e.text);
  if (!n) return;
  let r = ro(n);
  es = es.then(async () => {
    let n = await r;
    if (t !== fo) return;
    if (n && prefersMediaAudio && await playMedia(n, e.el)) return;
    if (t !== fo) return;
    if (!n || !(await ts(n, e.el, t))) { if (t === fo) await go(e, t); }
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
    stopMedia(),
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
  if (!t.queue) as();
  if (uo) is(n);
  else {
    lo = [...(t.queue && lo ? lo : []), ...n];
    prepareSpeech(n[0]?.text);
  }
}

function prepareSpeech(text) {
  if (!text || !mo() || da()) return;
  ho();
  const normalized = co(text);
  if (normalized) ha?.postMessage({type:"warm",text:normalized});
}
var ss = () => !!io || mo();

var cs = [`click`, `touchend`, `pointerup`, `keydown`];

function ls() {
  // Resume on every trusted gesture, not only the first. iOS may interrupt
  // Web Audio when another app/session controls audio or the page reappears.
  const first = !uo;
  uo = true;
  if (!da()) {
    ca();
    if (mo()) unlockMedia();
    if (first && !mo()) io?.speak(new SpeechSynthesisUtterance(" "));
  }
  const queued = lo;
  lo = null;
  if (queued && !da()) is(queued);
}
cs.forEach(event => window.addEventListener(event, ls, { capture: true, passive: true }));

var us = navigator.audioSession;

try { if (us) us.type = "playback"; } catch {}
(
  N.on(`languageChanged`, ho),
  ho());

export { as, os, ss, ho, prepareSpeech };
