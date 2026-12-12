// Название, слоган, адрес и темы теперь лежат в src/data/site.json
// и редактируются в админке (раздел «Настройки сайта»).
import data from './data/site.json';

export const SITE = {
  name: data.name,
  tagline: data.tagline,
  url: data.url,
  email: '',
  defaultLang: 'en',
  langs: ['en'], // потом добавим 'ru', 'pl'
};

export const THEMES = data.themes;
