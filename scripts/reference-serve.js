import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {dirname,resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const source = process.env.SOURCE === '1';
const root=resolve(dirname(fileURLToPath(import.meta.url)),source?'..':'../reference');
const types={'.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.wasm':'application/wasm','.bin':'application/octet-stream','.gguf':'application/octet-stream','.json':'application/json; charset=utf-8'};
const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||(source?8768:8767));
const publicDirs = new Set(['assets','audio','components','engine','lessons','locales','vendor']);
http.createServer(async(req,res)=>{
 try{
  if(req.method!=='GET'&&req.method!=='HEAD')throw Error();
  const url=new URL(req.url,'http://localhost');const pathname=decodeURIComponent(url.pathname);
  if(source && /^(?:\/zh(?:\/about|\/e\/[^/]+)?|\/about|\/e\/[^/]+)\/?$/.test(pathname)) {
    res.writeHead(302,{Location:'/'+url.search+'#'+pathname});res.end();return;
  }
  const ext=extname(pathname);
  const path=resolve(root,ext?'.'+pathname:'index.html');
  if(!path.startsWith(root+sep)||!types[extname(path)])throw Error();
  if(source && !['/','/index.html','/app.js','/manifest.webmanifest','/sw.js'].includes(pathname) && (!publicDirs.has(pathname.split('/')[1])||!ext))throw Error();
  const body=await readFile(path);
  const importMap = extname(path)==='.html' && body.toString().match(/<script type="importmap">([\s\S]*?)<\/script>/);
  const inlineHash = importMap ? " 'sha256-"+createHash('sha256').update(importMap[1]).digest('base64')+"'" : "";
  res.writeHead(200,{'Content-Type':types[extname(path)],'Cache-Control':/^\/audio\/mili\/bin\/[a-z]+-[0-9a-f]{10}\.(?:js|wasm|gguf)$/.test(pathname)?'public, max-age=31536000, immutable':'no-cache','X-Content-Type-Options':'nosniff',
   'Content-Security-Policy':"default-src 'self'; script-src 'self' https://lsong.org 'wasm-unsafe-eval'"+inlineHash+"; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://lsong.org; media-src 'self' blob: data:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'"});
  res.end(req.method==='HEAD'?undefined:body);
 }catch{res.writeHead(404);res.end('Not found');}
}).listen(port,host,()=>console.log('Why Lab listening at http://'+host+':'+port));
