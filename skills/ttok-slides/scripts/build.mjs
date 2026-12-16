import fs from 'node:fs';
import {resolve,dirname,extname} from 'node:path';
import {pathToFileURL} from 'node:url';
const themes=['midnight','paper','chalk','signal','clear','orchid'];
const kinds=['cover','visual','focus','points','chart','lab','quiz'];
const text=s=>typeof s==='string'&&s.trim().length>0;
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
export function validate(d){
 check(text(d?.title)&&Array.isArray(d.slides)&&d.slides.length>0,'Need title and slides[]');
 check(['ko','en'].includes(d.lang)&&themes.includes(d.theme),'Use lang ko/en and a known theme');
 d.slides.forEach((s,j)=>{
  const must=(ok,msg)=>check(ok,'Slide '+(j+1)+' · '+msg);
  must(text(s?.title)&&kinds.includes(s.type),'check title and type');
  if(s.image)must(/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s.image)&&text(s.alt),'embedded raster image with alt required');
  if(s.phases)must(s.type==='points'&&Array.isArray(s.phases)&&s.phases.length===s.items?.length&&s.phases.every(Number.isFinite),'one phase angle per item');
  if(s.art)must(['moon','orbit'].includes(s.art),'art must be moon or orbit');
  if(s.type==='cover')must(j<d.slides.length-1,'cover needs a following slide');
  if(s.type==='quiz'){
   must(Array.isArray(s.options)&&s.options.length>=2&&s.options.length<=5&&s.options.every(text),'2–5 options');
   must(Number.isInteger(s.answer)&&s.answer>=0&&s.answer<s.options.length&&text(s.explain),'zero-based answer and explanation');
  }
  if(['points','chart'].includes(s.type)){
   const chart=s.type==='chart';
   must(Array.isArray(s.items)&&s.items.length>=2&&s.items.length<=(chart?6:3)&&s.items.every(v=>Array.isArray(v)&&text(v[0])&&(chart?Number.isFinite(v[1])&&v[1]>=0:text(v[1]))),'check items');
  }
  if(s.type==='lab')must(text(s.html),'missing lab HTML');
 });
}
export function build(file,{theme,publicCopy=false}={}){
 const d=JSON.parse(fs.readFileSync(file,'utf8'));
 d.lang??='ko';d.theme=theme||d.theme||'midnight';
 const local=name=>{
  check(text(name)&&/^[\p{L}\p{M}\d _.-]+$/u.test(name)&&!name.startsWith('.'),'Use a local sibling filename');
  const path=resolve(dirname(file),name);
  check(fs.lstatSync(path).isFile(),'File required');
  return fs.readFileSync(path)
 };
 for(const s of d.slides||[]){
  if(publicCopy)delete s.notes;
  if(s.type==='lab'&&s.file){
   check(/\.html$/i.test(s.file),'Use .html for labs');
   s.html=local(s.file).toString();delete s.file
  }
  if(s.image&&!s.image.startsWith('data:')){
   const ext=extname(s.image).slice(1).toLowerCase().replace(/^jpg$/,'jpeg');
   check(['png','jpeg','gif','webp'].includes(ext),'Use PNG, JPEG, GIF or WebP');
   s.image='data:image/'+ext+';base64,'+local(s.image).toString('base64')
  }
 }
 validate(d);
 const title=d.title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return fs.readFileSync(new URL('../assets/player.html',import.meta.url),'utf8')
 .replace('lang="ko"','lang="'+d.lang+'"').replace('TTOK_DECK',()=>JSON.stringify(d).replaceAll('<','\\u003c'))
 .replace('TTOK_TITLE',()=>title)
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const [input,output,...flags]=process.argv.slice(2);
  check(input&&output&&/\.html$/i.test(output)&&/\.json$/i.test(input),'node build.mjs input.json output.html [--public] [--theme=paper] [--force]');
  check(flags.every(x=>['--public','--force'].includes(x)||x.startsWith('--theme=')),'Unknown option');
  const html=build(input,{theme:flags.find(x=>x.startsWith('--theme='))?.slice(8),publicCopy:flags.includes('--public')});
  fs.writeFileSync(output,html,{flag:flags.includes('--force')?'w':'wx'});
  console.log(output,Buffer.byteLength(html),'bytes · offline')
 }catch(e){console.error(e.message);process.exitCode=1}
}
