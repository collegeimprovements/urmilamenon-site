import {createServer} from 'node:http';
import {readFileSync,existsSync,statSync,createReadStream} from 'node:fs';
import {resolve,extname} from 'node:path';
import {pathToFileURL} from 'node:url';
const types={'.js':'text/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.pdf':'application/pdf','.mp4':'video/mp4','.xml':'application/xml','.html':'text/html; charset=utf-8'};
export function serve(root,build=false){
return createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 if(path.startsWith('/api/'))return res.writeHead(503).end('Local review only');
 const file=resolve(root,'.'+path);
 if(file!==root&&!file.startsWith(root+'/'))return res.writeHead(403).end();
 let f=path==='/'?root+'/index.html':file;
 if(build&&path==='/site.js')return res.writeHead(200,{'Content-Type':'text/javascript'}).end(readFileSync(f,'utf8')+'\nwindow.catalog={events:co,topics:ar,urls:Wa,articles:Ju};');
 if(build&&(path==='/'||!extname(f)))return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><html><head><meta charset="utf-8"><title>Build</title></head><body><div id="root"></div><script type="module" src="/site.js"></script></body></html>');
 if(path==='/'&&build)f=root+'/index.html';
 if(!extname(f))f+='.html';
 if(!existsSync(f)||!statSync(f).isFile())return res.writeHead(404).end();
 const size=statSync(f).size;
 const headers={'Content-Type':types[extname(f)]||'text/plain','Accept-Ranges':'bytes','Content-Length':size};
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
 if(m){
 const start=+m[1],end=Math.min(m[2]?+m[2]:size-1,size-1);
 if(start>end)return res.writeHead(416).end();
 res.writeHead(206,{...headers,'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':end-start+1});
 return createReadStream(f,{start,end}).pipe(res);
 }
 res.writeHead(200,headers);createReadStream(f).pipe(res)
})
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)serve(resolve('dist')).listen(4173,'127.0.0.1')
