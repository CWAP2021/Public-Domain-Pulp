import {randomUUID} from 'node:crypto';
import {downloadPath} from './agmk-offer.mjs';
export const counterStore='epub-downloads';
// Separate immutable events; no shared read/modify/write increments or visitor data.
export async function countDownload(request,response,{store,now=new Date(),id=randomUUID()}={}) {
 if(request.method!=='GET'||new URL(request.url).pathname!==downloadPath||response.status!==200||response.headers.get('Content-Type')!=='application/epub+zip')return false;
 const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 await store.setJSON(`agmk/${day}/${id}`,{book:'agmk',servedAt:now.toISOString()});
 return true;
}
