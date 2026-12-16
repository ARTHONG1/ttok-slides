import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {build,validate} from '../skills/ttok-slides/scripts/build.mjs';
import {publish,qr} from '../skills/ttok-slides/scripts/publish.mjs';
const file='skills/ttok-slides/assets/examples/moon.json';
test('published demo matches source and contains an inline lab',()=>{
 const page=build(file);
 assert.equal(page,readFileSync('docs/moon.html','utf8'));
 assert.ok(page.includes('moon')||page.includes('Moon'));
 const payload=JSON.parse(page.split('id="deck">')[1].split('</script>')[0]);
 assert.equal(payload.slides.length,9);
 assert.ok(payload.slides[4].html.includes('<canvas'));
 assert.ok(payload.slides.every(s=>s.notes));
 assert.equal(page.match(/<script/g).length,2);
});
test('invalid quiz and untrusted image fail validation',()=>{
 const d=JSON.parse(readFileSync(file));
 d.slides[2].answer=3;assert.throws(()=>validate(d),/zero-based/);
 d.slides[2].answer=0;d.slides[0].image='https://example.org/pic.jpg';
 assert.throws(()=>validate(d),/image/);
});
test('anonymous hosting excludes notes, verifies URL and makes local QR',async()=>{
 let html,steps=0;
 const r=await publish(file,async(url,o)=>{
  assert.equal(o.headers?.Authorization,undefined);
  switch(++steps){
   case 1:
    assert.equal(JSON.parse(o.body).files.length,1);
    return Response.json({slug:'demo',siteUrl:'https://demo.here.now',upload:{versionId:'v',finalizeUrl:'https://here.now/api/v1/publish/demo/finalize',uploads:[{url:'https://test.r2.cloudflarestorage.com/a',path:'index.html'}]}});
   case 2:
    assert.equal(o.method,'PUT');html=o.body;
    assert.ok(!html.includes('"notes":'));return new Response();
   case 3:return Response.json({currentVersionId:'v'});
   case 4:return new Response(html);
  }
 });
 assert.equal(r.verified,true);assert.match(qr(r.url),/<svg/);
});
