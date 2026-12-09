import {createDecipheriv} from 'node:crypto';
import {getStore} from '@netlify/blobs';
import payload from './payload.json' with {type:'json'};
import {offerResponse,downloadPath} from '../../lib/agmk-offer.mjs';
import {countDownload,counterStore} from '../../lib/agmk-download-counter.mjs';
export default async function handler(request) {
 const key=process.env.AGMK_DOWNLOAD_KEY;
 const ready=payload.ready===true && /^[a-f0-9]{64}$/i.test(key||'');
 const response=await offerResponse(request,{ready,loadEpub:()=>{
  const decipher=createDecipheriv('aes-256-gcm',Buffer.from(key,'hex'),Buffer.from(payload.iv,'base64'));
  decipher.setAuthTag(Buffer.from(payload.tag,'base64'));
  return Buffer.concat([decipher.update(Buffer.from(payload.data,'base64')),decipher.final()]);
 }});
 if(request.method==='GET' && new URL(request.url).pathname===downloadPath && response.status===200) {
 try{await countDownload(request,response,{store:getStore({name:counterStore,consistency:'strong'})});}
 catch{console.error('AGMK download counter write failed');}
 }
 return response;
}
export const config={path:['/downloads/a-good-man-to-know.epub','/api/agmk-offer']};
