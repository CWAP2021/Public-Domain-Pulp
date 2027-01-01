import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const base='https://publicdomainpulp.net',root=path.resolve('dist'),pages=[];
function walk(dir){for(const name of fs.readdirSync(dir)){const file=path.join(dir,name);if(fs.statSync(file).isDirectory())walk(file);else if(name.endsWith('.html')&&!file.includes('/admin/'))pages.push(file);}}walk(root);
const attrs=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m=>[m[1],m[2].replaceAll('&amp;','&')]));
const route=file=>'/'+path.relative(root,file).split(path.sep).join('/').replace(/index\.html$/,'');
const records=new Map();
for(const file of pages){
 const html=fs.readFileSync(file,'utf8'),url=base+route(file),lang=attrs(html.match(/<html\b[^>]*>/)[0]).lang;
 if(route(file)==='/email-signup/'){assert.ok(html.includes('noindex,nofollow'));continue;}
 const links=[...html.matchAll(/<link\b[^>]*>/g)].map(m=>attrs(m[0])),canonical=links.filter(l=>l.rel==='canonical');
 assert.equal(canonical.length,1,url);assert.equal(canonical[0].href,url,url);
 const graph=JSON.parse(html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
 assert.ok(Array.isArray(graph),url);const web=graph.find(n=>['WebPage','ItemPage'].includes(n['@type']));assert.equal(web.inLanguage,lang,url);assert.equal(web.url,url,url);
 if(web.mainEntity){const book=graph.find(n=>n['@id']===web.mainEntity['@id']);assert.equal(book?.['@type'],'Book',url);assert.equal(book.inLanguage,lang,url);if(lang!=='en')assert.equal(book.translationOfWork?.inLanguage,'en',url);}
 records.set(url,{lang,links,graph});
}
for(const [url,{links,lang}] of records){
 const alternates=links.filter(l=>l.rel==='alternate'&&l.hreflang);
 if(!alternates.length)continue;
 assert.ok(alternates.some(l=>l.hreflang===lang&&l.href===url),'Missing self alternate '+url);
 for(const a of alternates){const target=records.get(a.href);assert.ok(target,'Unknown alternate '+a.href);if(a.hreflang==='x-default')continue;assert.equal(target.lang,a.hreflang,a.href);assert.ok(target.links.some(l=>l.rel==='alternate'&&l.hreflang===lang&&l.href===url),'Missing reciprocal '+a.href);}
}
const xml=fs.readFileSync('dist/sitemap.xml','utf8'),locs=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(locs.length,new Set(locs).size,'Duplicate sitemap URLs');
for(const loc of locs)assert.ok(records.has(loc),'Nonexistent sitemap page '+loc);
for(const [url,{links}] of records){for(const a of links.filter(l=>l.rel==='alternate'&&l.hreflang))assert.ok(xml.includes(`hreflang="${a.hreflang}" href="${a.href}"`),'Sitemap missing language alternate');}
assert.ok(!locs.some(url=>/\/api\/|\/downloads\//.test(url)));
console.log(`SEO checks passed: ${records.size} pages; self canonicals, language-aware schema, reciprocal hreflang, existing alternate targets and unique sitemap URLs.`);
