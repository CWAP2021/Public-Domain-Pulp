import { randomUUID } from 'node:crypto';

export const counterStore = 'epub-downloads';
export const downloadPath = '/downloads/a-good-man-to-know-fr.epub';
// Separate immutable events; no subscriber or visitor information is stored.
export async function countDownload(request, response, { store, now = new Date(), id = randomUUID() } = {}) {
  if (request.method !== 'GET' || new URL(request.url).pathname !== downloadPath || response.status !== 200 || response.headers.get('Content-Type') !== 'application/epub+zip') return false;
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  await store.setJSON(`agmk-fr/${day}/${id}`, { book: 'agmk-fr', servedAt: now.toISOString() });
  return true;
}
