// A supplied translated manuscript supports an excerpt, not a claim of retail availability.
const previewEditions:Record<string,string[]>={
 'theres-always-another-ship':['fr','es'],
 'a-good-man-to-know':['fr','es'],
 'familiar-faces-dirty-business':['fr','es']
};
export const hasTranslatedPreview=(slug:string,lang:string)=>(previewEditions[slug]||[]).includes(lang);
export const translatedPreviewPath=(slug:string,lang:string)=>`/${lang}/books/${slug}/`;
