import {serve} from './serve.mjs';
import {browser} from './chrome.mjs';
import {pages} from './catalog.mjs';
import {resolve,dirname} from 'node:path';
import {readFileSync,writeFileSync,mkdirSync,cpSync,existsSync,rmSync,readdirSync,statSync} from 'node:fs';
import {once} from 'node:events';
const src=resolve('client/approved'),out=resolve('dist'),origin='https://urmilamenon.com';
const tags=readFileSync(src+'/tags.html','utf8');
const esc=str=>str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const write=(f,v)=>{mkdirSync(dirname(out+f),{recursive:true});writeFileSync(out+f,v)};
function render(path,[title,desc],html){
 const url=origin+path,reel=path==='/speaker-reel',article=path.startsWith('/insights/');
 const pic=reel?'/media/speaker-reel-share.jpg':path==='/community'?'/media/color-coded-community_77bbbc61.jpg':'/media/author_photo.jpg';
 const image=origin+pic;
 const person={'@type':'Person','@id':origin+'/#urmila',name:'Urmila Menon',url:origin+'/',jobTitle:'Keynote speaker and author'};
 const data={'@context':'https://schema.org','@type':article?'Article':'WebPage',name:title,url,description:desc,author:person};
 if(article)data.headline=title.split(' | ')[0];
 if(reel)data.mainEntity={'@type':'VideoObject',name:title,description:desc,thumbnailUrl:image,contentUrl:origin+'/media/keynote-2027.mp4',duration:'PT4M12S',inLanguage:'en'};
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="${article?'article':'website'}"><meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="${reel?'Urmila Menon · Keynote Speaker Reel':'Urmila Menon'}">
${reel?'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg">':''}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}">
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>
<link rel="stylesheet" href="/site.css">${tags}<noscript><style>.reveal{opacity:1;transform:none}</style></noscript></head><body><div id="root">${html}</div><script type="module" src="/site.js"></script></body></html>`
}
rmSync(out,{force:true,recursive:true});cpSync(src+'/public',out,{recursive:true});
for(const f of ['favicon.ico','favicon-32.png','favicon-192.png','apple-touch-icon.png'])if(existsSync('client/public/'+f))cpSync('client/public/'+f,out+'/'+f);
for(const f of ['site.js','site.css'])cpSync(src+'/'+f,out+'/'+f);
// The Worker needs each video's length to serve byte ranges (handleVideo in worker/index.ts).
write('/video-sizes.json',JSON.stringify(Object.fromEntries(readdirSync(out+'/media').filter(f=>f.endsWith('.mp4')).map(f=>['/media/'+f,statSync(out+'/media/'+f).size]))));
const server=serve(out,true).listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
let chrome;
try{
 chrome=await browser();
 const home=await chrome.capture(base+'/'),routes=pages(home.catalog);
 for(const [path,meta] of Object.entries(routes)){
  const {html}=path==='/'?home:await chrome.capture(base+path);
  write(path==='/'?'/index.html':path+'.html',render(path,meta,html));
 }
 write('/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(routes).map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>');
 write('/robots.txt','User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: '+origin+'/sitemap.xml\n');
 write('/404.html','<!doctype html><meta name="robots" content="noindex"><title>Page not found</title><a href="/">Urmila Menon</a>');
 console.log('Built',Object.keys(routes).length,'pages');
}finally{chrome?.close();server.closeAllConnections();server.close()}
