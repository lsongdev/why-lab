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
  const html=await readFile('index.html','utf8'); assert.match(html,/src="\.\/app\.js(?:\?v=[^"]+)?"/); assert.doesNotMatch(html,/index-[A-Za-z0-9]+\.js/);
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
test('installable manifest uses project-relative routes and valid PNG icons', async () => {
  const manifest = JSON.parse(await readFile('manifest.webmanifest','utf8'));
  assert.equal(manifest.display,'standalone');
  assert.equal(manifest.scope,'./');
  assert.ok(manifest.start_url.startsWith('./'));
  for (const icon of manifest.icons) {
    const image=await readFile(icon.src); const size=Number(icon.sizes.split('x')[0]);
    assert.equal(image.subarray(1,4).toString(),'PNG');
    assert.equal(image.readUInt32BE(16),size); assert.equal(image.readUInt32BE(20),size);
  }
  execFileSync(process.execPath,['--check','sw.js']);
  assert.match(await readFile('index.html','utf8'),/apple-touch-icon/);
  const sw=await readFile('sw.js','utf8');
  const files=JSON.parse(sw.match(/const files = (\[[\s\S]*?\]);/)[1]);
  for (const file of files) assert.ok((await readFile(file)).length>0,file);
});
test('all local module URLs share one release version', async () => {
  const html=await readFile('index.html','utf8');
  const version=html.match(/name="app-version" content="([^"]+)"/)[1];
  assert.match(version,/^[a-f0-9]{10}$/);
  assert.ok(html.includes('./app.js?v='+version));
  assert.ok(html.includes('./assets/style.css?v='+version));
  const imports=JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]).imports;
  for (const [source, target] of Object.entries(imports)) {
    assert.ok(source.startsWith('./'));
    assert.equal(target,source+'?v='+version);
    assert.ok((await readFile(source)).length);
  }
  assert.match(await readFile('app.js','utf8'),/https:\/\/lsong\.org\/scripts\/react\/index\.js/);
});
