import { createDecipheriv } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { countDownload, counterStore } from '../../lib/taas-fr-download-counter.mjs';
import payload from './payload.json' with { type: 'json' };
import { offerResponse } from '../../lib/taas-fr-offer.mjs';

export default async function handler(request) {
  const response = await offerResponse(request, { loadEpub: () => {
    const key = process.env.TAAS_DOWNLOAD_KEY;
    if (!key || !/^[a-f0-9]{64}$/i.test(key)) throw new Error('Download key unavailable');
    const decipher = createDecipheriv('aes-256-gcm', Buffer.from(key, 'hex'), Buffer.from(payload.iv, 'base64'));
    decipher.setAuthTag(Buffer.from(payload.tag, 'base64'));
    return Buffer.concat([decipher.update(Buffer.from(payload.data, 'base64')), decipher.final()]);
  }});
  try {
    await countDownload(request, response, { store: getStore({ name: counterStore, consistency: 'strong' }) });
  } catch {
    // A storage outage must not prevent a reader receiving their book.
    console.error('EPUB download counter write failed');
  }
  return response;
}
export const config = { path: ['/downloads/theres-always-another-ship-fr.epub', '/api/taas-fr-offer'] };
