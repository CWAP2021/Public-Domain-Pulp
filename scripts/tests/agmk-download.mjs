import assert from 'node:assert/strict';
import {offerResponse,startsAt,expiresAt,downloadPath} from '../../netlify/lib/agmk-offer.mjs';
import {countDownload} from '../../netlify/lib/agmk-download-counter.mjs';
const url='https://publicdomainpulp.net'+downloadPath,records=new Map();
const store={setJSON:async(k,v)=>records.set(k,v)};
let loads=0;const loadEpub=()=>{loads++;return new Uint8Array([80,75,3,4]);};
async function serve({method='GET',path=url,now=startsAt,ready=true,loader=loadEpub}={}){
 const req=new Request(path,{method}),response=await offerResponse(req,{now,ready,loadEpub:loader});
 await countDownload(req,response,{store,now:new Date(now)});return response;
}
assert.equal((await serve({now:startsAt-1})).status,404);assert.equal(loads,0);
assert.equal((await serve({ready:false})).status,503);assert.equal(loads,0);
assert.equal((await serve({now:expiresAt})).status,410);assert.equal(loads,0);
const ok=await serve();assert.equal(ok.status,200);assert.equal(records.size,1);
assert.match(ok.headers.get('Content-Disposition'),/attachment; filename="A_Good_Man/);
for(const h of ['Cache-Control','CDN-Cache-Control','Netlify-CDN-Cache-Control'])assert.match(ok.headers.get(h),/no-store/);
assert.equal((await serve({method:'HEAD'})).status,200);assert.equal(records.size,1);
assert.equal((await serve({method:'POST'})).status,405);
assert.equal((await serve({loader:()=>{throw Error('missing')}})).status,503);
assert.equal((await serve({path:'https://publicdomainpulp.net/other'})).status,404);
for(const [now,ready,active] of [[startsAt-1,true,false],[startsAt,true,true],[expiresAt-1,true,true],[expiresAt,true,false],[startsAt,false,false]]){
 const r=await serve({path:'https://publicdomainpulp.net/api/agmk-offer',now,ready});assert.equal((await r.json()).active,active);
}
assert.equal(records.size,1);
await Promise.all(Array.from({length:20},()=>serve()));assert.equal(records.size,21);
assert.ok([...records.keys()].every(k=>k.startsWith('agmk/2026-12-15/')));
assert.deepEqual(Object.keys([...records.values()][0]).sort(),['book','servedAt']);
assert.equal((await serve({now:expiresAt-1})).status,200);
console.log('AGMK tests passed: launch/expiry boundaries, readiness, correct attachment, no cache, concurrent events, exclusion of HEAD/status/failures, no visitor data.');
