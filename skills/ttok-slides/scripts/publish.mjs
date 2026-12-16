// One explicit, temporary, anonymous publication. No account keys or folder uploads.
import {build} from './build.mjs';
import QR from './vendor/qr.cjs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {writeFileSync,existsSync} from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';

export function qr(url){
 const q=QR(0,'M');q.addData(url);q.make();
 return q.createSvgTag({cellSize:8,margin:32});
}
export async function publish(file,request=fetch){
 const html=build(file,{publicCopy:true});
 const api='https://here.now/api/v1/publish';
 const meta={path:'index.html',contentType:'text/html; charset=utf-8',size:Buffer.byteLength(html),hash:createHash('sha256').update(html).digest('hex')};
 async function send(step,url,options){
  const r=await request(url,{...options,redirect:'error',signal:AbortSignal.timeout(35000)}).catch(e=>{throw Error(step+" failed ("+(e.cause?.code||"network")+"). Keep the offline HTML.")});
  if(!r.ok)throw Error(step+' failed (HTTP '+r.status+'). Keep the offline copy.');
  return r
 }
 const post=(step,url,data)=>send(step,url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>r.json());
 const info=await post('Create',api,{files:[meta],ttlSeconds:86400});
 const {upload,siteUrl,expiresAt,slug}=info;
 if(!/^[a-z0-9-]+$/.test(slug)||new URL(siteUrl).origin!=='https://'+slug+'.here.now'||upload?.finalizeUrl!==api+'/'+slug+'/finalize'||!upload.versionId)throw Error('Unexpected site details');
 const part=upload.uploads?.[0];
 if(part){
  const dest=new URL(part.url);
  if(part.path!=='index.html'||dest.protocol!=='https:'||!dest.hostname.endsWith('.r2.cloudflarestorage.com'))throw Error('Unexpected upload target');
  await send('Upload',part.url,{method:'PUT',body:html,headers:{'Content-Type':part.headers?.['Content-Type']||meta.contentType}})
 }else if(!upload.skipped?.length)throw Error('Missing upload');
 const done=await post('Finalize',upload.finalizeUrl,{versionId:upload.versionId});
 if(!done.currentVersionId)throw Error('Could not confirm publication');
 const url=new URL(siteUrl).origin+'/';
 let verified=false;
 for(const delay of [0,1200,3000]){
  await wait(delay);
  try{
   const page=await send('Check',url,{});
   if((await page.text()).includes(html.split('<script type="application/json" id="deck">')[1].split('</script>')[0])){verified=true;break}
  }catch{}
 }
 const expiry=done.expiresAt||expiresAt;
 return {url,verified,expiresAt:expiry||null,notice:'Public for up to 24 hours. Save the offline HTML now. 공개 링크는 최대 24시간 유지됩니다. HTML 원본을 보관하세요.'}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const [file,flag,out]=process.argv.slice(2);
  if(!file?.endsWith('.json')||flag!=='--public-24h'||(out&&(!out.endsWith('.svg')||existsSync(out))))throw Error('Usage: node publish.mjs deck.json --public-24h [new-qr.svg]');
  const result=await publish(file);console.log(JSON.stringify(result,null,2));
  if(result.verified&&out)writeFileSync(out,qr(result.url),{flag:'wx'});
  if(!result.verified)process.exitCode=2
 }catch(e){console.error(e.message.replace(/https?:\S+/g,'[URL]'));process.exitCode=1}
}
