// Local preparation only. Never uploads, deploys or modifies TAAS.
import fs from 'node:fs';
import {randomBytes,createCipheriv,createHash} from 'node:crypto';
const source=process.argv[2];
if(!source)throw Error('Provide the publisher-approved AGMK EPUB path.');
const bytes=fs.readFileSync(source);
if(bytes[0]!==0x50||bytes[1]!==0x4b)throw Error('Expected an EPUB ZIP.');
const keyFile='.env.agmk-download';
const existing=fs.existsSync(keyFile)?fs.readFileSync(keyFile,'utf8').match(/^AGMK_DOWNLOAD_KEY=([a-f0-9]{64})$/m)?.[1]:null;
if(fs.existsSync(keyFile)&&!existing)throw Error('Existing AGMK key file is invalid; refusing to overwrite it.');
const key=existing?Buffer.from(existing,'hex'):randomBytes(32),iv=randomBytes(12);
const cipher=createCipheriv('aes-256-gcm',key,iv);
const data=Buffer.concat([cipher.update(bytes),cipher.final()]);
fs.mkdirSync('netlify/functions/download-agmk',{recursive:true});
if(!existing)fs.writeFileSync(keyFile,'AGMK_DOWNLOAD_KEY='+key.toString('hex')+'\n',{mode:0o600,flag:'wx'});
const payloadPath='netlify/functions/download-agmk/payload.json';
fs.writeFileSync(payloadPath+'.tmp',JSON.stringify({ready:true,iv:iv.toString('base64'),tag:cipher.getAuthTag().toString('base64'),data:data.toString('base64')}));
fs.renameSync(payloadPath+'.tmp',payloadPath);
console.log('Prepared encrypted AGMK payload locally. SHA-256:',createHash('sha256').update(bytes).digest('hex'));
