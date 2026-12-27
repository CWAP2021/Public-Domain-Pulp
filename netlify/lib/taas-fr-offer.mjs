// Midnight in Paris at the end of December 31, 2026. No browser clock is trusted.
export const expiresAt = Date.parse('2027-01-01T00:00:00+01:00');
export const downloadPath = '/downloads/theres-always-another-ship-fr.epub';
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
  if (new URL(request.url).pathname === '/api/taas-fr-offer') {
    return new Response(request.method === 'HEAD' ? null : JSON.stringify({ active, expiresAt: new Date(expiresAt).toISOString() }), { headers: {...headers, 'Content-Type': 'application/json'} });
  }
  if (!active) return new Response(request.method === 'HEAD' ? null : 'This free EPUB promotion has ended. Visit https://publicdomainpulp.net/fr/books/theres-always-another-ship/ for book information.', { status: 410, headers: {...headers, 'Content-Type': 'text/plain; charset=utf-8'} });
  try {
    const bytes = await loadEpub();
    return new Response(request.method === 'HEAD' ? null : bytes, { headers: {...headers,
      'Content-Type': 'application/epub+zip',
      'Content-Disposition': 'attachment; filename="Il_y_a_toujours_un_autre_bateau_FR_r4_ARC.epub"',
      'Content-Length': String(bytes.length)
    }});
  } catch {
    return new Response(request.method === 'HEAD' ? null : 'The download is temporarily unavailable. Please try again later.', {status:503, headers:{...headers, 'Content-Type':'text/plain; charset=utf-8', 'Retry-After':'300'}});
  }
}
