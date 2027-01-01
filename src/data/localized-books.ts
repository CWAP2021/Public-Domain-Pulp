import {editionCovers} from './edition-covers';
import {hasTranslatedPreview} from './translated-editions';
export type HomeLanguage='fr'|'es';
const copy:Record<HomeLanguage,Record<string,{title?:string,teaser:string}>>={
 fr:{
  'tomorrow':{teaser:'Jane Porter choisit l’Afrique. Un accident impossible la projette à Baltimore, six siècles plus tard. Tarzan appartient à la mémoire collective ; son propre avenir reste à inventer.'},
  'the-man-from-africa':{teaser:'Tarzan traverse six siècles pour retrouver Jane Porter. Elle a commencé une nouvelle vie dans le futur ; leurs retrouvailles leur demandent plus qu’ils ne l’imaginaient.'},
  'a-wilder-tomorrow':{teaser:'Des communautés prospèrent là où les cartes de Baltimore ne signalent personne. Tandis que Tarzan devient un symbole politique, Jane se retrouve au cœur d’une lutte pour l’avenir.'},
  'twenty-five-dollars-a-night':{teaser:'Frank Bluto offre à Betty Boop vingt-cinq dollars par nuit pour écouter. Quand Betty disparaît et que Mabel est battue, Popeye découvre que l’argent facile mène à des affaires dangereuses.'},
  'my-blue-heaven':{teaser:'Betty Boop apprend à tenir une scène. Popeye reprend toujours la mer. Entre chansons, lettres et retours au port, ils découvrent ce qu’exige une vie à deux.'},
  'catalina':{teaser:'Après l’incendie qui ferme le club de Bluto, Betty Boop et Popeye partent pour Catalina avec Mabel et un charmant oisif. Danse, romance et indice inattendu compliquent les vacances.'},
  'familiar-faces-dirty-business':{title:'Visages connus, sales affaires',teaser:'Cinq cents dollars pour photographier un mari infidèle : Nancy Drew franchit des portes qu’elle a toujours évitées et découvre les arrangements privés des puissants de Calder City.'},
  'the-night-has-rules':{teaser:'Des meurtres dans la pègre font circuler le nom du Shadow. Le Spider entre en scène, Dick Tracy suit les indices et Nancy Drew accepte une cliente terrifiée.'},
  'public-enemy-number-one':{teaser:'Une descente antidrogue laisse un policier mort et le chef des inspecteurs menotté. Les preuves du drame disparaissent entre les mains de ceux qui ont tenté de le tuer.'},
  'the-hottest-day-of-the-year':{teaser:'Millford étouffe sous la chaleur. Becky, Jenny, Danny et Mark découvrent que leur bibliothécaire veille sur bien plus que des livres.'},
  'theres-always-another-ship':{title:'Il y a toujours un autre bateau',teaser:'Un marin qui doit reprendre la mer. Une chanteuse qui mène sa propre vie. Une nouvelle à lire entre Twenty-Five Dollars a Night et Catalina, ou indépendamment.'},
  'a-good-man-to-know':{title:'Un homme qu’on gagne à connaître',teaser:'Hal Wagner dans une nouvelle policière historique de l’univers de Calder City. Une histoire indépendante, également publiée en huit épisodes dans Wednesdays with Wes.'}
 },
 es:{
  'tomorrow':{teaser:'Jane Porter elige África. Un accidente imposible la lleva a Baltimore seis siglos después, donde Tarzán forma parte de la memoria colectiva y su propio futuro sigue por inventar.'},
  'the-man-from-africa':{teaser:'Tarzán cruza seis siglos para encontrar a Jane Porter. Ella ha empezado una vida en el futuro, y el reencuentro les exige más de lo que esperaban.'},
  'a-wilder-tomorrow':{teaser:'Prosperan comunidades donde los mapas de Baltimore no señalan habitantes. Mientras Tarzán se convierte en un símbolo político, Jane afronta una lucha por decidir el futuro.'},
  'twenty-five-dollars-a-night':{teaser:'Frank Bluto ofrece a Betty Boop veinticinco dólares por noche por escuchar. Cuando ella desaparece y Mabel recibe una paliza, Popeye descubre que el dinero fácil se ha vuelto peligroso.'},
  'my-blue-heaven':{teaser:'Betty Boop aprende a dominar el escenario. Popeye siempre vuelve al mar. Entre canciones, cartas y regresos, empiezan a descubrir lo que exige una vida juntos.'},
  'catalina':{teaser:'Tras el incendio que cierra el club de Bluto, Betty Boop y Popeye viajan a Catalina con Mabel y un encantador caballero ocioso. El baile, el romance y una pista inesperada complican las vacaciones.'},
  'familiar-faces-dirty-business':{title:'Caras conocidas, negocios sucios',teaser:'Quinientos dólares por fotografiar a un marido infiel llevan a Nancy Drew más allá de las puertas que siempre ha evitado y hasta los acuerdos privados de los poderosos de Calder City.'},
  'the-night-has-rules':{teaser:'Unos asesinatos entre gánsteres ponen el nombre de la Sombra en boca de Calder City. Aparece la Araña, Dick Tracy sigue las pruebas y Nancy Drew acepta a una clienta aterrorizada.'},
  'public-enemy-number-one':{teaser:'Una redada antidroga deja a un policía muerto y al jefe de detectives esposado. Las pruebas desaparecen en manos de los hombres que intentaron matarlo.'},
  'the-hottest-day-of-the-year':{teaser:'Millford se asfixia de calor. Becky, Jenny, Danny y Mark descubren que su bibliotecario cuida de mucho más que libros.'},
  'theres-always-another-ship':{title:'Siempre hay otro barco',teaser:'Un marinero con un barco que alcanzar. Una artista con vida propia. Una novela corta situada entre Twenty-Five Dollars a Night y Catalina, que también puede leerse por separado.'},
  'a-good-man-to-know':{title:'Un hombre que conviene conocer',teaser:'Hal Wagner protagoniza una novela corta de crimen histórico del universo de Calder City. Una historia independiente, también publicada en ocho episodios en Wednesdays with Wes.'}
 }
};
export function localizedBook(slug:string,lang:HomeLanguage){
 const text=copy[lang][slug];
 if(!text)throw new Error(`Missing ${lang} home card: ${slug}`);
 const prefix=slug==='a-good-man-to-know'?'agmk':slug==='theres-always-another-ship'?'taas':slug;
 return {...text,cover:editionCovers[`${prefix}-${lang}`],hasPreview:hasTranslatedPreview(slug,lang),url:hasTranslatedPreview(slug,lang)?`/${lang}/books/${slug}/`:`/books/${slug}/`};
}
