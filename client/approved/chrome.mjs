// Chromium's local debugging pipe. No browser port is opened.
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
export async function browser(){
 const profile=mkdtempSync(tmpdir()+'/site-');
 const proc=spawn(process.env.CHROME||'google-chrome',['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--remote-debugging-pipe','--user-data-dir='+profile,...(process.env.SANDBOXED_BUILD==='1'?['--no-sandbox']:[])],{stdio:['ignore','ignore','ignore','pipe','pipe']});
 let id=0,buffer='',sessionId;
 const pending=new Map();
 proc.stdio[4].setEncoding('utf8').on('data',data=>{
  const chunks=(buffer+data).split('\0');buffer=chunks.pop();
  for(const part of chunks){const msg=JSON.parse(part);if(pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id)}}
 });
 const send=(method,params={})=>new Promise((ok,fail)=>{
  const token=++id,timer=setTimeout(()=>fail(Error(method+' timed out')),12000);
  pending.set(token,msg=>{clearTimeout(timer);msg.error?fail(Error(JSON.stringify(msg.error))):ok(msg.result)});
  proc.stdio[3].write(JSON.stringify({id:token,method,params,sessionId})+'\0')
 });
 const {targetId}=await send('Target.createTarget',{url:'about:blank'});
 sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId;
 await send('Network.enable');await send('Network.setBlockedURLs',{urls:['https://*','*.mp4','*.webp','*.jpeg','*.jpg','*.png']});
 return {async capture(url){
  await send('Page.navigate',{url});
  for(let i=0;i<100;i++){
   await new Promise(r=>setTimeout(r,30));
   const reply=await send('Runtime.evaluate',{expression:'location.href==='+JSON.stringify(url)+' && window.catalog && document.querySelector("main") && ({catalog:window.catalog,html:document.querySelector("#root").innerHTML})',returnByValue:true});
   if(reply.result?.value?.html)return reply.result.value;
  }
  throw Error('Render failed '+url)
 },close(){proc.once('exit',()=>rmSync(profile,{recursive:true,force:true,maxRetries:4}));proc.kill()}}
}
