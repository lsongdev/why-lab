// Release helper: keep imports readable, and invalidate local assets together
// with one content-hash version. No bundler or runtime build step.
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = path => resolve(root,path);
const sw = await readFile(file("sw.js"),"utf8");
const files = JSON.parse(sw.match(/const files = (\[[\s\S]*?\]);/)[1]);
const index = await readFile(file("index.html"),"utf8");
const template = index
  .replace(/\s*<meta name="app-version" content="[^"]*"\s*\/>/g,"")
  .replace(/\s*<script type="importmap">[\s\S]*?<\/script>/g,"")
  .replace(/((?:src|href)="\.\/[^"?]+)\?v=[^"]+/g,"$1");
const hash = createHash("sha256");
hash.update(template);
hash.update(sw);
for (const path of files.filter(path => path !== "index.html").sort()) {
  hash.update(path);
  hash.update(await readFile(file(path)));
}
const version = hash.digest("hex").slice(0,10);
const imports = Object.fromEntries(files.filter(path => path.endsWith(".js") && path !== "app.js")
  .sort().map(path => ["./"+path,"./"+path+"?v="+version]));
const importMap = JSON.stringify({imports},null,2).split("\n").map(line=>"    "+line).join("\n");
const updated = template
  .replace(/((?:src|href)="\.\/[^"?]+)"/g,`$1?v=${version}"`)
  .replace('    <script type="module"', `    <meta name="app-version" content="${version}" />\n    <script type="importmap">\n${importMap}\n    </script>\n    <script type="module"`);
await writeFile(file("index.html"),updated);
console.log("Asset version:",version);
