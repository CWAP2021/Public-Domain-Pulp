// Run only when replacing the approved EPUB. The key stays outside Git and ZIPs.
import fs from 'node:fs';
import { randomBytes, createCipheriv, createHash } from 'node:crypto';
const source = process.argv[2];
if (!source) throw new Error('Provide the approved EPUB path');
const bytes = fs.readFileSync(source);
if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) throw new Error('Expected an EPUB ZIP file');
const key = randomBytes(32), iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([cipher.update(bytes), cipher.final()]);
fs.mkdirSync('netlify/functions/download-taas', {recursive:true});
fs.writeFileSync('netlify/functions/download-taas/payload.json', JSON.stringify({iv:iv.toString('base64'),tag:cipher.getAuthTag().toString('base64'),data:data.toString('base64')}));
fs.writeFileSync('.env.taas-download', 'TAAS_DOWNLOAD_KEY='+key.toString('hex')+'\n', {mode:0o600});
console.log('Encrypted approved EPUB. SHA-256:', createHash('sha256').update(bytes).digest('hex'));
