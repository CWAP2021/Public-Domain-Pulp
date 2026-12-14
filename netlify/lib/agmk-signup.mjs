import { createHash } from 'node:crypto';
import { startsAt, expiresAt } from './agmk-offer.mjs';
const LIST = 'fe6c4908-ca17-11f1-8c09-3783faf29a95';
const TAG = 'AGMK-free-EPUB';
const success = 'Request received. Check your inbox for the EPUB, and confirm your subscription if EmailOctopus asks you to. Please check your spam folder too.';
const headers = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'};
const reply = (status,message)=>new Response(JSON.stringify({message}),{status,headers});
export async function signupResponse(request,{apiKey,fetcher=fetch,now=Date.now()}={}) {
 if(request.method!=='POST')return reply(405,'Please use the giveaway signup form.');
 if(now<startsAt)return reply(404,'The free EPUB giveaway opens December 15, 2026.');
 if(now>=expiresAt)return reply(410,'This free EPUB promotion has ended.');
 if(request.headers.get('origin')!=='https://publicdomainpulp.net')return reply(403,'Please submit the form on PublicDomainPulp.net.');
 if(!apiKey)return reply(503,'Signup is temporarily unavailable. Please try again later.');
 let form;try {const body=await request.text();if(body.length>4096)return reply(413,'Please check your form.');form=new URLSearchParams(body);}catch{return reply(400,'Please check your form.');}
 if(form.get('website'))return reply(200,success);
 const email=(form.get('email')||'').trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||form.get('consent')!=='yes')return reply(400,'Enter a valid email address and confirm your consent.');
 const base=`https://emailoctopus.com/api/1.6/lists/${LIST}/contacts`;
 async function call(url,method,data){const r=await fetcher(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify({api_key:apiKey,...data}),signal:AbortSignal.timeout(15000)});let d;try{d=await r.json();}catch{throw Error('provider');}return {ok:r.ok,data:d};}
 try {
  // Omit status so EmailOctopus retains this list's existing double-opt-in policy.
  // Add the tag in a separate update to trigger the existing tag-added automation.
  const created=await call(base,'POST',{email_address:email});
  let contact=created.data;
  if(!created.ok){
   if((created.data?.error?.code||created.data?.code)!=='MEMBER_EXISTS_WITH_EMAIL_ADDRESS')throw Error('provider');
   const hash=createHash('md5').update(email).digest('hex');
   const r=await fetcher(`${base}/${hash}?api_key=${encodeURIComponent(apiKey)}`,{signal:AbortSignal.timeout(15000)});
   if(!r.ok)throw Error('provider');contact=await r.json();
  }
  // Never silently resubscribe an opted-out address, or disclose subscription status.
  if(contact.status==='UNSUBSCRIBED')return reply(200,success);
  if(!contact.id)throw Error('provider');
  const updated=await call(`${base}/${contact.id}`,'PUT',{tags:{[TAG]:true}});
  if(!updated.ok)throw Error('provider');
  return reply(200,success);
 }catch{return reply(502,'We could not complete your request. Please try again shortly or contact the publisher.');}
}
