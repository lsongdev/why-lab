import { currentLanguage, languageTag } from "../locales/index.js";
import { i18n } from "../vendor/i18next.js";
import { da as isMuted, ca as getAudioContext } from "./effects.js";
import { prefersMediaAudio, unlockMedia, playMedia, stopMedia } from "./media.js";

const SAMPLE_RATE = 24000;
const INITIALIZATION_TIMEOUT = 20000;
const pending = new Map();
let workerState = "idle";
let worker = null;
let requestId = 0;
let initializationTimer;
const systemSpeech = window.speechSynthesis ?? null;

function showEngine(engine) {
  document.documentElement.dataset.ttsEngine = engine;
}
function wantsMili() {
  return currentLanguage() === "zh" && workerState !== "failed";
}

function failWorker() {
  clearTimeout(initializationTimer);
  showEngine("system-fallback");
  workerState = "failed";
  worker?.terminate();
  worker = null;
  cancelPending();
}

function cancelPending() {
  for (const resolve of pending.values()) resolve(null);
  pending.clear();
}

function initializeWorker() {
  if (workerState !== "idle") return;
  workerState = "loading";
  showEngine("mili-loading");
  initializationTimer = setTimeout(failWorker, INITIALIZATION_TIMEOUT);
  try {
    const workerUrl = new URL("./tts-worker.js", import.meta.url);
    workerUrl.searchParams.set("v", document.querySelector('meta[name="app-version"]')?.content || "dev");
    worker = new Worker(workerUrl, {type:"module"});
  } catch {
    failWorker();
    return;
  }
  worker.onerror = failWorker;
  worker.onmessage = ({data}) => {
    if (data === "failed") {
      failWorker();
    } else if (data === "ready") {
      clearTimeout(initializationTimer);
      workerState = "ready";
      showEngine("mili-ready");
    } else {
      pending.get(data.id)?.(data.audio);
      pending.delete(data.id);
    }
  };
}

function synthesize(text) {
  return new Promise(resolve => {
    if (!worker) return resolve(null);
    const id = ++requestId;
    pending.set(id, resolve);
    worker.postMessage({id,text});
  });
}

export function warmSpeech() {
  if (wantsMili() && !isMuted()) initializeWorker();
}

const voicePreferences = {
  zh: [
    /xiaoxiao/i, /xiaoyi/i, /google.*(普通话|mandarin)/i,
    /tingting.*(premium|enhanced|高级|优化)/i, /tingting|婷婷/i, /yu-?shu|语舒/i, /lili|莉莉/i
  ],
  en: [
    /\b(ana|aria|jenny)\b.*natural/i, /google us english/i,
    /(ava|zoe|samantha|allison).*(premium|enhanced)/i,
    /samantha/i, /\b(ava|allison|zira)\b/i
  ]
};
let systemVoice = null;
function selectSystemVoice() {
  if (!systemSpeech) return;
  const voices = systemSpeech.getVoices();
  const mandarin = voices.filter(voice => /^zh[-_](CN|Hans)/i.test(voice.lang) || /^cmn/i.test(voice.lang));
  const lang = currentLanguage();
  const matches = lang === "en"
    ? voices.filter(voice => /^en[-_]US/i.test(voice.lang))
    : mandarin.length ? mandarin : voices.filter(voice => /^zh/i.test(voice.lang));
  for (const preference of voicePreferences[lang]) {
    const voice = matches.find(voice => preference.test(voice.name));
    if (voice) { systemVoice = voice; return; }
  }
  systemVoice = lang === "en" ? null : matches[0] ?? null;
}
if (systemSpeech) {
  selectSystemVoice();
  systemSpeech.addEventListener?.("voiceschanged", selectSystemVoice);
  i18n.on("languageChanged", selectSystemVoice);
}

function normalizeText(text) {
  return text.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200B}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu,"")
    .replace(/[▶↩～~]/g,"")
    .replace(/°/g,currentLanguage() === "zh" ? "度" : " degrees").trim();
}

let deferredLines = null;
let activated = navigator.userActivation?.hasBeenActive === true;
let generation = 0;
let useMiliForBatch = null;
let activeBufferSource = null;
let playbackQueue = Promise.resolve();

function playSystemSpeech(line, version) {
  return new Promise(resolve => {
    const text = normalizeText(line.text);
    if (!text || !systemSpeech) return resolve();
    showEngine(currentLanguage() === "zh" ? "system-fallback" : "system");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = systemVoice?.lang ?? languageTag();
    if (systemVoice) utterance.voice = systemVoice;
    utterance.rate = 0.95;
    utterance.pitch = 1.15;
    utterance.onstart = () => {
      if (version === generation) line.el?.classList.add("speaking");
    };
    utterance.onend = utterance.onerror = () => {
      line.el?.classList.remove("speaking");
      resolve();
    };
    systemSpeech.speak(utterance);
  });
}

async function playWebAudio(samples, element, version) {
  const context = getAudioContext();
  if (!context || !samples.length || version !== generation) return false;
  // Safari can interrupt audio when returning from another audio session.
  if (context.state !== "running") {
    await Promise.race([
      context.resume().catch(() => {}),
      new Promise(resolve => setTimeout(resolve,1500)),
    ]);
  }
  if (version !== generation) return true;
  if (context.state !== "running") {
    showEngine("mili-blocked");
    return false;
  }
  return new Promise(resolve => {
    showEngine("mili");
    const buffer = context.createBuffer(1,samples.length,SAMPLE_RATE);
    buffer.copyToChannel(samples,0);
    const source = activeBufferSource = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => {
      element?.classList.remove("speaking");
      resolve(true);
    };
    element?.classList.add("speaking");
    try { source.start(); }
    catch {
      element?.classList.remove("speaking");
      resolve(false);
    }
  });
}

function enqueueMili(line, version) {
  const text = normalizeText(line.text);
  if (!text) return;
  // Synthesis starts right away; only playback is serialized.
  const result = synthesize(text);
  playbackQueue = playbackQueue.then(async () => {
    const samples = await result;
    if (version !== generation) return;
    if (samples && prefersMediaAudio && await playMedia(samples,line.el)) return;
    if (version !== generation) return;
    if (!samples || !(await playWebAudio(samples,line.el,version))) {
      if (version === generation) await playSystemSpeech(line,version);
    }
  });
}

function playLines(lines) {
  useMiliForBatch ??= wantsMili();
  if (useMiliForBatch) getAudioContext();
  else systemSpeech?.resume();
  for (const line of lines) {
    if (useMiliForBatch) enqueueMili(line,generation);
    else playSystemSpeech(line,generation);
  }
}

export function stopSpeech() {
  generation++;
  useMiliForBatch = null;
  deferredLines = null;
  playbackQueue = Promise.resolve();
  if (pending.size) worker?.postMessage("cancel");
  cancelPending();
  stopMedia();
  activeBufferSource?.stop();
  activeBufferSource = null;
  systemSpeech?.cancel();
  document.querySelectorAll(".speaking").forEach(element => element.classList.remove("speaking"));
}

export function speak(input,{queue = false} = {}) {
  if (!hasSpeech() || isMuted()) return;
  warmSpeech();
  const lines = typeof input === "string" ? [{text:input}] : input;
  if (!queue) stopSpeech();
  if (activated) playLines(lines);
  else {
    deferredLines = [...(queue && deferredLines ? deferredLines : []), ...lines];
    prepareSpeech(lines[0]?.text);
  }
}

export function prepareSpeech(text) {
  if (!text || !wantsMili() || isMuted()) return;
  warmSpeech();
  const normalized = normalizeText(text);
  if (normalized) worker?.postMessage({type:"warm",text:normalized});
}

export function hasSpeech() {
  return !!systemSpeech || wantsMili();
}

function resumeOnGesture() {
  const first = !activated;
  activated = true;
  if (!isMuted()) {
    getAudioContext();
    if (wantsMili()) unlockMedia();
    if (first && !wantsMili()) systemSpeech?.speak(new SpeechSynthesisUtterance(" "));
  }
  const queued = deferredLines;
  deferredLines = null;
  if (queued && !isMuted()) playLines(queued);
}

for (const event of ["click","touchend","pointerup","keydown"]) {
  window.addEventListener(event,resumeOnGesture,{capture:true,passive:true});
}
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
i18n.on("languageChanged",warmSpeech);
warmSpeech();

// Stable compatibility exports for the existing science simulation modules.
export {stopSpeech as as, speak as os, hasSpeech as ss, warmSpeech as ho};
