import assert from 'node:assert/strict';
const events=new Map(),store={setJSON:async(k,v)=>events.set(k,v)};
for(const id of ['taas-es','taas-fr','agmk-es','agmk-fr']){
 const {offerResponse,expiresAt,downloadPath}=await import(`../../netlify/lib/${id}-offer.mjs`);
 const {countDownload}=await import(`../../netlify/lib/${id}-download-counter.mjs`);
 const request=new Request('https://publicdomainpulp.net'+downloadPath),bytes=Buffer.from('test EPUB response');
 const active=await offerResponse(request,{now:expiresAt-1,loadEpub:()=>bytes});
 assert.equal(active.status,200);assert.deepEqual(Buffer.from(await active.clone().arrayBuffer()),bytes);
 assert.match(active.headers.get('Content-Disposition'),/ARC.epub/);
 await Promise.all(Array.from({length:5},()=>countDownload(request,active,{store})));
 assert.equal([...events.keys()].filter(k=>k.startsWith(id+'/')).length,5);
 const expired=await offerResponse(request,{now:expiresAt,loadEpub:()=>{throw Error('Expired file must not load');}});
 assert.equal(expired.status,410);const size=events.size;
 await countDownload(request,expired,{store});
 await countDownload(new Request(request.url,{method:'HEAD'}),active,{store});assert.equal(events.size,size);
}
assert.equal(events.size,20);console.log('All four translated endpoints: file responses, separate counters, concurrent requests, HEAD exclusion and exact expiry passed.');
