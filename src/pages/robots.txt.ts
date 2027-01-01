import {searchIndexingEnabled,site} from '../data/catalog';
export function GET(){return new Response(searchIndexingEnabled?`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nSitemap: ${site.url}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain'}});}
