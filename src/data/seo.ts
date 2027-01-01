import {books,site} from './catalog';
import {languages} from './languages';
import {editionCovers} from './edition-covers';
const translatedSlugs=['theres-always-another-ship','a-good-man-to-know','familiar-faces-dirty-business'];
const samples=Object.values(import.meta.glob('../../content/excerpts/*-sample.json',{eager:true,import:'default'})) as any[];
export const cleanPath=(path:string)=>path==='/'?'/':path.endsWith('.html')?path:path.replace(/\/?$/,'/');
export function languageAlternates(path:string){
 const base=path.replace(/^\/(fr|es)\//,'/');
 if(!['/','/fr/','/es/'].includes(path)&&!translatedSlugs.some(slug=>base===`/books/${slug}/`))return [];
 return [...languages.map(l=>({code:l.code,path:base==='/'?l.home:l.code==='en'?base:`/${l.code}${base}`})),{code:'x-default',path:base}];
}
export function pageBook(path:string,lang:string,title:string,description:string){
 const match=/^\/(?:fr\/|es\/)?books\/([^/]+)\/$/.exec(path);if(!match)return null;
 const slug=match[1],sample=samples.find(e=>e.language===lang&&(e.book===slug||(e.book==='taas'&&slug==='theres-always-another-ship')||(e.book==='agmk'&&slug==='a-good-man-to-know')));
 const source=books.find(book=>book.slug===slug);
 const edition=editionCovers[`${slug==='theres-always-another-ship'?'taas':slug==='a-good-man-to-know'?'agmk':slug}-${lang}`];
 const name=sample?.title||source?.title||(slug==='the-jane-chronicles-omnibus'?'The Jane Porter Chronicles Omnibus':title);
 const author=sample?.author||source?.author||(slug==='the-jane-chronicles-omnibus'?'Samara Bellingham':undefined);
 return {'@type':'Book','@id':new URL(path,site.url).href+'#book',name,url:new URL(path,site.url).href,inLanguage:lang,description,...(author?{author:{'@type':'Person',name:author}}:{}),...(edition||source?.cover?{image:new URL(edition?.src||source!.cover,site.url).href}:{}),...(lang!=='en'?{translationOfWork:{'@type':'Book','@id':new URL(`/books/${slug}/`,site.url).href+'#book',name:source?.title||(slug==='theres-always-another-ship'?'There’s Always Another Ship':slug==='a-good-man-to-know'?'A Good Man to Know':name),inLanguage:'en'}}:{})};
}
export function structuredPage({path,lang,title,description,image,schema}:{path:string,lang:string,title:string,description:string,image:string,schema?:any}){
 const url=new URL(path,site.url).href,base=site.url.replace(/\/$/,'');
 const automatic=pageBook(path,lang,title,description);
 const main=schema?.['@type']==='Book'?{...automatic,...schema,'@context':undefined,'@id':url+'#book',inLanguage:lang}:automatic;
 const graph:any[]=[
  {'@type':'Organization','@id':base+'/#publisher',name:site.name,url:site.url,sameAs:[site.profile]},
  {'@type':'WebSite','@id':base+'/#website',name:site.name,url:site.url,inLanguage:['en','fr','es'],publisher:{'@id':base+'/#publisher'}},
  {'@type':path.includes('/books/')&&main?'ItemPage':'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:lang,isPartOf:{'@id':base+'/#website'},publisher:{'@id':base+'/#publisher'},primaryImageOfPage:{'@type':'ImageObject',url:new URL(image,site.url).href},...(main?{mainEntity:{'@id':url+'#book'}}:{})}
 ];
 if(main)graph.push({...main,publisher:{'@id':base+'/#publisher'}});
 else if(schema&&schema['@type']!=='Organization')graph.push({...schema,'@context':undefined});
 if(automatic){const home=lang==='en'?'/':`/${lang}/`;graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[{'@type':'ListItem',position:1,name:lang==='fr'?'Accueil':lang==='es'?'Inicio':'Home',item:new URL(home,site.url).href},{'@type':'ListItem',position:2,name:automatic.name,item:url}]});}
 return {'@context':'https://schema.org','@graph':graph};
}
