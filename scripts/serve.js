import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||8765);
http.createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const path=resolve(root,'.'+pathname.replace(/\/$/,'/index.html'));
  if(!path.startsWith(root.endsWith(sep)?root:root+sep)||!mime[extname(path)]) throw Error();
  if(!(await stat(path)).isFile())throw Error();
  const body=await readFile(path);
  res.writeHead(200,{'Content-Type':mime[extname(path)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});res.end(body);
 }catch{res.writeHead(404);res.end('Not found');}
}).listen(port,host,()=>console.log('Why Lab listening at http://'+host+':'+port));
