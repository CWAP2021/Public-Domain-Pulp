// Usage: netlify blobs:list epub-downloads --json | node scripts/report-epub-downloads.mjs
let input='';
for await (const chunk of process.stdin) input+=chunk;
const data=JSON.parse(input);
const blobs=Array.isArray(data)?data:(data.blobs??[]);
const days={};
for(const blob of blobs){const key=typeof blob==='string'?blob:blob.key;const match=/^taas\/(\d{4}-\d{2}-\d{2})\//.exec(key??'');if(match)days[match[1]]=(days[match[1]]??0)+1;}
console.log('TAAS successful EPUB requests (includes repeats and bots)');
for(const day of Object.keys(days).sort()) console.log(`${day}: ${days[day]}`);
console.log(`Total: ${Object.values(days).reduce((a,b)=>a+b,0)}`);
