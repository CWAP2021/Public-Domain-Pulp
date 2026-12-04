import { randomUUID } from 'node:crypto';
import { downloadPath } from './taas-offer.mjs';

export const counterStore = 'epub-downloads';
// One immutable event per request avoids lost increments during concurrent downloads.
// Store no subscriber details, IP addresses, cookies, or user agents.
export async function countDownload(request, response, { store, now = new Date(), id = randomUUID() } = {}) {
  if (request.method !== 'GET' || new URL(request.url).pathname !== downloadPath || response.status !== 200 || response.headers.get('Content-Type') !== 'application/epub+zip') return false;
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  await store.setJSON(`taas/${day}/${id}`, { book: 'taas', servedAt: now.toISOString() });
  return true;
}
