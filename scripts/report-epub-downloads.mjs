// Optional argument: taas (default), agmk, taas-es, taas-fr, agmk-es, agmk-fr, or all.
// Usage: netlify blobs:list epub-downloads --json | node scripts/report-epub-downloads.mjs
let input='';
for await (const chunk of process.stdin) input+=chunk;
const data=JSON.parse(input);
const blobs=Array.isArray(data)?data:(data.blobs??[]);
const selection=process.argv[2]||'taas';
if(!['taas','agmk','taas-es','taas-fr','agmk-es','agmk-fr','all'].includes(selection))throw Error('Choose taas, agmk, taas-es, taas-fr, agmk-es, agmk-fr or all');
const days={};
for(const blob of blobs){const key=typeof blob==='string'?blob:blob.key;const match=/^(taas-es|taas-fr|agmk-es|agmk-fr|taas|agmk)\/(\d{4}-\d{2}-\d{2})\//.exec(key??'');if(match&&(selection==='all'||match[1]===selection)){const label=selection==='all'?`${match[1].toUpperCase()} ${match[2]}`:match[2];days[label]=(days[label]??0)+1;}}
console.log(`${selection.toUpperCase()} successful EPUB requests (includes repeats and bots)`);
for(const day of Object.keys(days).sort()) console.log(`${day}: ${days[day]}`);
console.log(`Total: ${Object.values(days).reduce((a,b)=>a+b,0)}`);
