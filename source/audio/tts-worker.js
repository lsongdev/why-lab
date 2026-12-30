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
let chain = Promise.resolve();
const initialized = (async () => {
  const manifest = await fetch(new URL('files.json', ROOT)).then(r => {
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
    postMessage({id,audio: length ? audio : null},[audio.buffer]);
  } catch (error) {
    console.error('Mili TTS synthesis:',error);
    postMessage({id,audio:null});
  }
}
onmessage = ({data}) => {
  if (data === 'cancel') {generation++;return;}
  if (!data || typeof data.text !== 'string' || !Number.isSafeInteger(data.id)) return;
  const version = generation;
  chain = chain.then(() => synthesize(data,version));
};
