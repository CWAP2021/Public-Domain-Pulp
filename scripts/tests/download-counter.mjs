import assert from 'node:assert/strict';
import { countDownload } from '../../netlify/lib/download-counter.mjs';
import { offerResponse, expiresAt } from '../../netlify/lib/taas-offer.mjs';
const url='https://publicdomainpulp.net/downloads/theres-always-another-ship.epub';
const events=new Map();
const store={setJSON:async(key,value)=>events.set(key,value)};
const now=new Date('2026-12-04T23:30:00Z');
async function serve(method='GET',path=url,time=expiresAt-1,fail=false){
 const request=new Request(path,{method});
 const response=await offerResponse(request,{now:time,loadEpub:()=>{if(fail)throw Error();return new Uint8Array([80,75]);}});
 return countDownload(request,response,{store,now});
}
await Promise.all(Array.from({length:20},()=>serve()));
assert.equal(events.size,20);
assert.ok([...events.keys()].every(key=>key.startsWith('taas/2026-12-05/')));
await serve('HEAD');await serve('POST');await serve('GET','https://publicdomainpulp.net/api/taas-offer');await serve('GET',url,expiresAt);await serve('GET',url,expiresAt-1,true);
assert.equal(events.size,20);
assert.deepEqual(Object.keys([...events.values()][0]).sort(),['book','servedAt']);
console.log('Counter checks passed: concurrent requests, Paris dates, HEAD/status/errors/expiry excluded, no visitor data.');
