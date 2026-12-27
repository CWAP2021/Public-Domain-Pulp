// Midnight in Paris at the end of December 31, 2026. No browser clock is trusted.
export const expiresAt = Date.parse('2027-01-01T00:00:00+01:00');
export const downloadPath = '/downloads/a-good-man-to-know-es.epub';
const headers = {
  'Cache-Control': 'no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, noarchive',
  'X-Content-Type-Options': 'nosniff'
};
export async function offerResponse(request, { now = Date.now(), loadEpub } = {}) {
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405, headers: {...headers, Allow: 'GET, HEAD'} });
  const active = now < expiresAt;
  if (new URL(request.url).pathname === '/api/agmk-es-offer') {
    return new Response(request.method === 'HEAD' ? null : JSON.stringify({ active, expiresAt: new Date(expiresAt).toISOString() }), { headers: {...headers, 'Content-Type': 'application/json'} });
  }
  if (!active) return new Response(request.method === 'HEAD' ? null : 'This free EPUB promotion has ended. Visit https://publicdomainpulp.net/es/books/a-good-man-to-know/ for book information.', { status: 410, headers: {...headers, 'Content-Type': 'text/plain; charset=utf-8'} });
  try {
    const bytes = await loadEpub();
    return new Response(request.method === 'HEAD' ? null : bytes, { headers: {...headers,
      'Content-Type': 'application/epub+zip',
      'Content-Disposition': 'attachment; filename="Un_hombre_que_conviene_conocer_ES_v3_ARC.epub"',
      'Content-Length': String(bytes.length)
    }});
  } catch {
    return new Response(request.method === 'HEAD' ? null : 'The download is temporarily unavailable. Please try again later.', {status:503, headers:{...headers, 'Content-Type':'text/plain; charset=utf-8', 'Retry-After':'300'}});
  }
}
