import data from '../../content/settings/characters.json';
export const characters=data.characters;
export const charactersForBook=(bookId:string)=>characters.filter(character=>character.bookIds.includes(bookId));
