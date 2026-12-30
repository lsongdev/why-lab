// Replace this adapter with a WASM voice later. Browser-installed voices are
// the only voices selected here; no recording, network or API keys.
export function createNarrator({speech=globalThis.speechSynthesis, Utterance=globalThis.SpeechSynthesisUtterance}={}) {
 let enabled=false;
 function stop(){speech?.cancel();}
 function speak(text){
  if(!enabled||!text||!speech||!Utterance)return false;
  const voices=speech.getVoices();
  const voice=voices.find(v=>v.localService&&/^zh[-_]/i.test(v.lang))||voices.find(v=>v.localService&&/^zh/i.test(v.lang));
  if(!voice)return false;
  stop();const utterance=new Utterance(text);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.88;speech.speak(utterance);return true;
 }
 return {get enabled(){return enabled},set enabled(v){enabled=Boolean(v);if(!enabled)stop()},speak,stop};
}
