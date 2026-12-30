import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
async function walk(dir) {
  const files = await readdir(dir, {withFileTypes: true});
  return (await Promise.all(files.map(f => f.isDirectory() ? walk(resolve(dir,f.name)) : resolve(dir,f.name)))).flat();
}
test('all ESM files parse', async () => {
  for (const file of (await Promise.all(['audio','components','engine','lessons','locales','vendor'].map(walk))).flat().concat(resolve('app.js')).filter(f=>f.endsWith('.js'))) execFileSync(process.execPath, ['--check',file]);
});
test('all six original course modules have matching routes', async () => {
  for (const [file,id] of Object.entries({'fan':'why-fan-spins','bike':'why-bike-balances','earth':'why-earth-spins','ac/cold':'why-ac-blows-cold','ac/warm':'why-ac-blows-warm','stars':'why-stars-twinkle'})) assert.ok((await readFile('lessons/'+file+'.js','utf8')).includes(id),id);
});
test('entry uses ESM source, not a bundled artifact', async () => {
  const html=await readFile('index.html','utf8'); assert.match(html,/src="\.\/app\.js"/); assert.doesNotMatch(html,/index-[A-Za-z0-9]+\.js/);
});
test('Mili model files match manifest byte lengths and runtime exists', async () => {
  const root = 'audio/mili/';
  const data = JSON.parse(await readFile(root+'files.json','utf8'));
  for (const {name,size} of [data.yomi, ...data.voices.map(v=>v.file), data.simd.wasm, data.relaxed.wasm]) {
    assert.equal((await readFile(root+name)).length,size,name);
  }
  for (const variant of [data.simd,data.relaxed]) assert.ok((await readFile(root+variant.glue)).length>0);
  assert.match(await readFile('audio/speech.js','utf8'),/new URL\("\.\/tts-worker\.js", import\.meta\.url\)/);
});
