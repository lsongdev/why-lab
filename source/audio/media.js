// Safari's media playback path is separate from Web Audio. Reuse one element
// and unlock it during an actual tap before playing synthesized speech.
export function pcmToWav(samples, sampleRate = 24000) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const ascii = (offset, value) => [...value].forEach((c,i) => view.setUint8(offset+i,c.charCodeAt(0)));
  ascii(0,"RIFF"); view.setUint32(4,buffer.byteLength-8,true);
  ascii(8,"WAVE"); ascii(12,"fmt "); view.setUint32(16,16,true);
  view.setUint16(20,1,true); view.setUint16(22,1,true);
  view.setUint32(24,sampleRate,true); view.setUint32(28,sampleRate*2,true);
  view.setUint16(32,2,true); view.setUint16(34,16,true);
  ascii(36,"data"); view.setUint32(40,samples.length*2,true);
  samples.forEach((sample,i) => view.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,sample))*32767),true));
  return new Blob([buffer],{type:"audio/wav"});
}
export const prefersMediaAudio = /iPad|iPhone|iPod/.test(navigator.userAgent)
  || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let player, primed = false, priming = false, current, primeUrl;
export function unlockMedia() {
  if (!prefersMediaAudio || primed || priming || current) return;
  player ??= new Audio();
  priming = true;
  const url = primeUrl ??= URL.createObjectURL(pcmToWav(new Float32Array(1200)));
  player.src = url;
  player.play().then(() => {
    primed = true;
    if (!current && player.src === url) player.pause();
  }).catch(() => {}).finally(() => {
    priming = false;
  });
}
export function stopMedia() {
  current?.finish(true);
}
export function playMedia(samples, element) {
  player ??= new Audio();
  stopMedia();
  return new Promise(resolve => {
    const url = URL.createObjectURL(pcmToWav(samples));
    let timer, settled = false;
    const finish = result => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      player.onended = player.onerror = null;
      player.pause();
      player.removeAttribute("src");
      player.load();
      setTimeout(() => URL.revokeObjectURL(url), 500);
      element?.classList.remove("speaking");
      current = null;
      resolve(result);
    };
    current = {finish};
    player.onended = () => finish(true);
    player.onerror = () => finish(false);
    player.src = url;
    if (primeUrl) { URL.revokeObjectURL(primeUrl); primeUrl = null; }
    timer = setTimeout(() => finish(false), 2500);
    player.play().then(() => {
      if (settled) return;
      primed = true;
      clearTimeout(timer);
      element?.classList.add("speaking");
      document.documentElement.dataset.ttsEngine = "mili-media";
    }).catch(() => finish(false));
  });
}
