// Mili TTS adapter. All text processing and inference happen on this worker.
// Runtime assets and weights: kevinzhow/mili-tts (Apache-2.0).
const ROOT = new URL('./mili/', import.meta.url);
const relaxedSIMD = WebAssembly.validate(new Uint8Array([
  0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,
  65,1,253,15,65,2,253,15,253,128,2,11,
]));
async function download(name) {
  const response = await fetch(new URL(name, ROOT));
  if (!response.ok) throw new Error(name + ': ' + response.status);
  return new Uint8Array(await response.arrayBuffer());
}
let generation = 0;
const MAX_CACHE_BYTES = 4 * 1024 * 1024;
const audioCache = new Map();
let cacheBytes = 0;
let running = false;
const activeQueue = [];
let warmRequest = null;
function remember(text, audio) {
  if (!audio.length || audio.byteLength > MAX_CACHE_BYTES || audioCache.has(text)) return;
  audioCache.set(text, audio);
  cacheBytes += audio.byteLength;
  while (cacheBytes > MAX_CACHE_BYTES || audioCache.size > 12) {
    const key = audioCache.keys().next().value;
    cacheBytes -= audioCache.get(key).byteLength;
    audioCache.delete(key);
  }
}
function cached(text) {
  const audio = audioCache.get(text);
  if (audio) { audioCache.delete(text); audioCache.set(text, audio); }
  return audio;
}
function deliver(id, pcm) {
  if (!Number.isSafeInteger(id)) return;
  if (!pcm?.length) { postMessage({id,audio:null}); return; }
  // Keep the bounded cache in the worker, transfer a separate playback copy.
  const audio = pcm.slice();
  postMessage({id,audio},[audio.buffer]);
}
const initialized = (async () => {
  const manifestUrl = new URL('files.json', ROOT);
  manifestUrl.searchParams.set('v', new URL(import.meta.url).searchParams.get('v') || 'dev');
  const manifest = await fetch(manifestUrl).then(r => {
    if (!r.ok) throw new Error('TTS manifest unavailable');
    return r.json();
  });
  const {glue,wasm} = manifest[relaxedSIMD ? 'relaxed' : 'simd'];
  const voice = manifest.voices[0].file;
  const [runtime,code,yomi,weights] = await Promise.all([
    import(new URL(glue, ROOT).href), download(wasm.name),
    download(manifest.yomi.name), download(voice.name),
  ]);
  await runtime.default({module_or_path:code});
  const model = new runtime.Mili();
  model.load_yomi(yomi);
  const location = runtime.reserve(weights.length);
  new Uint8Array(runtime.wasm_memory().buffer,location,weights.length).set(weights);
  const voiceId = model.load_voice();
  if (model.sample_rate() !== 24000) throw new Error('Unexpected TTS sample rate');
  model.speak(['<bos>','a','<eos>'],new Uint8Array([0,1,0]),voiceId,0,1,0,0).free();
  postMessage('ready');
  return {model,voiceId};
})().catch(error => {
  console.error('Mili TTS initialization:',error);
  postMessage('failed');
  return null;
});
async function synthesize({id,text}, version) {
  const state = await initialized;
  if (!state || version !== generation) return;
  try {
    const hit = cached(text);
    if (hit) { deliver(id,hit); return; }
    const {model,voiceId} = state;
    const parts = [];
    let length = 0;
    for (const {symbols,tones} of JSON.parse(model.read(text))) {
      if (version !== generation) return;
      const speech = model.speak(symbols,Uint8Array.from(tones),voiceId,0,1,0,0);
      const pcm = speech.audio();
      speech.free();
      parts.push(pcm);
      length += pcm.length;
      // Allow passage changes and cancellation between sentences.
      await new Promise(resolve => setTimeout(resolve,0));
    }
    if (version !== generation) return;
    const audio = new Float32Array(length);
    let offset = 0;
    for (const part of parts) {audio.set(part,offset);offset += part.length;}
    remember(text, audio);
    deliver(id, audio);
  } catch (error) {
    console.error('Mili TTS synthesis:',error);
    deliver(id, null);
  }
}
async function pump() {
  if (running) return;
  running = true;
  try {
    const state = await initialized;
    if (!state) return;
    while (activeQueue.length || warmRequest) {
      const job = activeQueue.shift() ?? warmRequest;
      if (job === warmRequest) warmRequest = null;
      await synthesize(job, job.version);
    }
  } finally { running = false; }
}
onmessage = ({data}) => {
  if (data === "cancel") {
    generation++;
    activeQueue.length = 0;
    warmRequest = null;
    return;
  }
  if (!data || typeof data.text !== "string") return;
  const job = {...data, version:generation};
  if (data.type === "warm") {
    if (!cached(data.text)) warmRequest = job;
  } else if (Number.isSafeInteger(data.id)) {
    // A demand request takes priority over any speculative request.
    if (warmRequest?.text === data.text) warmRequest = null;
    activeQueue.push(job);
  } else return;
  void pump();
};
