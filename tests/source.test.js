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
  for (const file of (await walk('source')).filter(f=>f.endsWith('.js'))) execFileSync(process.execPath, ['--check',file]);
});
test('all six original course modules have matching routes', async () => {
  for (const [file,id] of Object.entries({'fan':'why-fan-spins','bike':'why-bike-balances','earth':'why-earth-spins','ac/cold':'why-ac-blows-cold','ac/warm':'why-ac-blows-warm','stars':'why-stars-twinkle'})) assert.ok((await readFile('source/lessons/'+file+'.js','utf8')).includes(id),id);
});
test('entry uses ESM source, not a bundled artifact', async () => {
  const html=await readFile('source/index.html','utf8'); assert.match(html,/src="\/app\.js"/); assert.doesNotMatch(html,/index-[A-Za-z0-9]+\.js/);
});
