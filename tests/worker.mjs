import {stripTypeScriptTypes} from 'node:module';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const source=readFileSync('worker/index.ts','utf8').replace(/^import .*$/gm,'');
const doubles=`
class EmailMessage{constructor(from,to,raw){Object.assign(this,{from,to,raw})}}
function createMimeMessage(){
 const data=[];
 return Object.fromEntries([...['setSender','setRecipient','setHeader','setSubject','addMessage'].map(k=>[k,(...args)=>data.push(args)]),['asRaw',()=>JSON.stringify(data)]])
}`;
const app=(await import('data:text/javascript;base64,'+Buffer.from(doubles+stripTypeScriptTypes(source)).toString('base64'))).default;
const sent=[];
const env={SEB:{send:async m=>sent.push(m)}};
const call=async (obj,method='POST')=>(await app.fetch(new Request('https://urmilamenon.com/api/contact',{method,body:JSON.stringify(obj)}),env)).status;
const valid={name:'Local test',email:'test@example.org',type:'keynote',size:'145',venue:'London',budget:'testbudget',discovery:'referral'};
assert.equal(await call(undefined,'GET'),405);
assert.equal(await call({}),400);
assert.equal(await call({...valid,email:'bad'}),400);
assert.equal(await call({...valid,company_website:'spam'}),400);
assert.equal(await call({...valid,enquiry_check:'autofilled'}),400);
assert.equal(sent.length,0);
assert.equal(await call(valid),200);
assert.equal(sent.length,1);
for(const f of ['Reply-To',...Object.values(valid)])assert.ok(sent[0].raw.includes(f));
env.SEB.send=async()=>{throw Error('simulated failure')};
const log=console.error;console.error=()=>{};assert.equal(await call(valid),502);console.error=log;
console.log('Worker handling passed with simulated MIME and delivery');

const host = 'https://urmilamenon.com';
const assets = {ASSETS:{fetch:async r=>new Response(new URL(r.url).pathname,{status:r.url.endsWith('/missing')?404:200})}};
for(const [input,expected] of [
 [host+'/keynotes/human-agency-in-the-age-of-ai/?ref=share','/keynotes/the-misfit-advantage?ref=share'],
 ['http://www.urmilamenon.com/about/?via=share','/?via=share#about'],
 ['http://urmilamenon.com/keynotes?ref=1','/keynotes?ref=1'],
 ['https://www.urmilamenon.com/speaker-reel','/speaker-reel'],
 [host+'/contact','/#contact'],
 [host+'/media/WhatsAppVideo2026-07-05at10.30.53AM_0db8b2de.mp4','/media/bookazine-launch.mp4']
]){
 const response=await app.fetch(new Request(input),assets);
 assert.equal(response.status,308);
 assert.equal(response.headers.get('Location'),host+expected);
}
for(const path of ['/privacy','/missing','/']){
 const response=await app.fetch(new Request(host+path),assets);
 assert.equal(response.status,path==='/missing'?404:200);
 assert.equal(response.headers.get('X-Content-Type-Options'),'nosniff');
 assert.ok(response.headers.has('Strict-Transport-Security'));
 assert.equal(await response.text(),path);
}
console.log('Redirects, headers and status preservation passed');
