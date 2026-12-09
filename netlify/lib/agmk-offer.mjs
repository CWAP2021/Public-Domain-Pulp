// Promotion boundaries use the server clock, at midnight in Paris.
export const startsAt = Date.parse('2026-12-15T00:00:00+01:00');
export const expiresAt = Date.parse('2027-01-01T00:00:00+01:00');
export const downloadPath = '/downloads/a-good-man-to-know.epub';
export const landingPath = '/books/a-good-man-to-know/';
const headers = {
 'Cache-Control':'no-store, max-age=0', 'CDN-Cache-Control':'no-store',
 'Netlify-CDN-Cache-Control':'no-store', 'X-Robots-Tag':'noindex, noarchive',
 'X-Content-Type-Options':'nosniff'
};
export async function offerResponse(request,{now=Date.now(),loadEpub,ready=false}={}) {
 const head=request.method==='HEAD';
 const reply=(status,message,extra={})=>new Response(head?null:message,{status,headers:{...headers,'Content-Type':'text/plain; charset=utf-8',...extra}});
 if(!['GET','HEAD'].includes(request.method))return reply(405,'Method not allowed.',{Allow:'GET, HEAD'});
 const active=ready && now>=startsAt && now<expiresAt;
 if(new URL(request.url).pathname==='/api/agmk-offer')return reply(200,JSON.stringify({active,startsAt:new Date(startsAt).toISOString(),expiresAt:new Date(expiresAt).toISOString(),ready}),{'Content-Type':'application/json'});
 if(new URL(request.url).pathname!==downloadPath)return reply(404,'Not found.');
 if(now<startsAt)return reply(404,'The free EPUB giveaway opens December 15, 2026.');
 if(now>=expiresAt)return reply(410,`This free EPUB promotion has ended. Visit https://publicdomainpulp.net${landingPath}`);
 if(!ready)return reply(503,'The download is being prepared. Please try again later.',{'Retry-After':'300'});
 try {
  const bytes=await loadEpub();
  return new Response(head?null:bytes,{headers:{...headers,'Content-Type':'application/epub+zip','Content-Disposition':'attachment; filename="A_Good_Man_to_Know_Wes_Hamilton.epub"','Content-Length':String(bytes.length)}});
 } catch {return reply(503,'The download is temporarily unavailable. Please try again later.',{'Retry-After':'300'});}
}
