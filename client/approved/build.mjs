import {createHash} from 'node:crypto';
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
function metadata(path,[title,desc]){
 const url=origin+path,reel=path==='/speaker-reel',article=path.startsWith('/insights/');
 const group=path.split('/')[1];
 const card=({
   '/':'speaking','/media':'media','/author':'book','/community':'community','/schools':'schools',
   '/color-coded-conversations':'community','/engagements/bookazine':'book','/engagements/hong-kong-literary-festival':'book',
   '/engagements/harpers-bazaar':'community','/engagements/community-conversations':'community','/engagements/walk-and-talk':'community',
   '/engagements/hong-kong-academy':'schools','/engagements/stamford':'schools','/engagements/cuhk':'schools',
   '/engagements/tedxhkust':'speaking','/engagements/offbeat-sparks':'speaking','/engagements/green-woman-festival':'stage',
   '/engagements/women-of-hong-kong':'community','/engagements/symbiosis-ssodl':'speaking','/engagements/egn-peer-network':'speaking','/engagements/vodafone-min':'speaking'
 })[path]||({keynotes:'stage',insights:'insights',engagements:'engagements'})[group]||'speaking';
 const pic=reel?'/media/speaker-reel-share.jpg':'/share/'+card+'.jpg';
 const alt=reel?'Urmila Menon · Keynote Speaker Reel':({speaking:'Urmila Menon at Offbeat Sparks',media:'Urmila Menon in the RTHK studio',book:'Urmila at the Color Coded book launch',community:'Guests in conversation with Urmila at The Hari',schools:'Urmila speaking at Hong Kong Academy',stage:'Urmila addressing a live audience',insights:'Urmila laughing with audience members',engagements:'The audience at Offbeat Sparks'})[card];
 const image=origin+pic;
 const shareDescription=reel?'Watch Urmila Menon on stage. The Misfit Advantage, human agency in the age of AI and the power of human connection.':desc;
 const person={'@type':'Person','@id':origin+'/#urmila',name:'Urmila Menon',url:origin+'/',jobTitle:'Keynote speaker and author'};
 const data={'@context':'https://schema.org','@type':article?'Article':'WebPage',name:title,url,description:desc,author:person};
 if(article)data.headline=title.split(' | ')[0];
 if(reel)data.mainEntity={'@type':'VideoObject',name:title,description:desc,thumbnailUrl:image,contentUrl:origin+'/media/keynote-2027.mp4',duration:'PT4M12S',inLanguage:'en'};
 return `<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(shareDescription)}"><meta property="og:type" content="${article?'article':'website'}"><meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="${alt}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}">
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>`;
}
function asset(ext,content){
 const hash=createHash('sha256').update(content).digest('hex').slice(0,20);
 const url='/static/site-'+hash+'.'+ext;
 write(url,content);
 return url;
}
function render(head,html,js,css){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${head}
<link rel="stylesheet" href="${css}"><link rel="modulepreload" href="${js}">${tags}<noscript><style>.reveal{opacity:1;transform:none}</style></noscript></head><body><div id="root">${html}</div><script type="module" src="${js}"></script></body></html>`
}
rmSync(out,{force:true,recursive:true});cpSync(src+'/public',out,{recursive:true});
for(const f of ['favicon.ico','favicon-32.png','favicon-192.png','apple-touch-icon.png'])if(existsSync('client/public/'+f))cpSync('client/public/'+f,out+'/'+f);
for(const f of ['site.js','site.css'])cpSync(src+'/'+f,out+'/'+f);
// Store the reel in upload-sized parts, but serve one seekable MP4 at the original URL.
// A future single-file replacement takes precedence over the parts.
const reelPath='/media/keynote-2027.mp4';
if(!existsSync(out+reelPath)){
 const dir=src+'/reel/';
 const parts=readdirSync(dir).filter(f=>/^keynote-2027[.]part[0-9]{2}$/.test(f)).sort();
 const reel=Buffer.concat(parts.map(f=>readFileSync(dir+f)));
 if(createHash('sha256').update(reel).digest('hex')!=='f54860475f26cea75605e6854d22344d1505ec83cf164b1e22cb063a5d9ce810')throw Error('Incomplete or changed speaker reel');
 write(reelPath,reel);
}
// The Worker needs each video's length to serve byte ranges (handleVideo in worker/index.ts).
write('/video-sizes.json',JSON.stringify(Object.fromEntries(readdirSync(out+'/media').filter(f=>f.endsWith('.mp4')).map(f=>['/media/'+f,statSync(out+'/media/'+f).size]))));
const server=serve(out,true).listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
let chrome;
try{
 chrome=await browser();
 const home=await chrome.capture(base+'/'),routes=pages(home.catalog);
 const heads=Object.fromEntries(Object.entries(routes).map(([path,meta])=>[path,metadata(path,meta)]));
 const js=asset('js',readFileSync(src+'/site.js','utf8').replace('/* ROUTE_HEADS */ null',()=>JSON.stringify(heads)));
 const css=asset('css',readFileSync(src+'/site.css'));
 write('/_headers',readFileSync(out+'/_headers','utf8')+'\n/static/*\n  Cache-Control: public, max-age=31536000, immutable\n');
 for(const path of Object.keys(routes)){
  const {html}=path==='/'?home:await chrome.capture(base+path);
  write(path==='/'?'/index.html':path+'.html',render(heads[path],html,js,css));
 }
 write('/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(routes).map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>');
 write('/robots.txt','User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: '+origin+'/sitemap.xml\n');
 const missing=await chrome.capture(base+'/404');
 write('/404.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Urmila Menon</title><link rel="stylesheet" href="/site.css">${tags}</head><body><div id="root">${missing.html}</div><script type="module" src="/site.js"></script></body></html>`);
 console.log('Built',Object.keys(routes).length,'pages');
}finally{chrome?.close();server.closeAllConnections();server.close()}
