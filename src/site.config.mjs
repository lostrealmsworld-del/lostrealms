// Название, слоган, адрес и темы лежат в src/data/site.json
// и редактируются в админке (раздел «Настройки сайта»).
import { existsSync } from 'node:fs';
import data from './data/site.json';

export const SITE = {
  name: data.name,
  tagline: data.tagline,
  taglineFor: (lang) => (data.taglines && data.taglines[lang]) || data.tagline,
  url: data.url,
  email: '',
  defaultLang: 'en',
  // Языки сайта. Новый язык добавляется, когда готовы все его страницы.
  langs: ['en', 'uk'],
};

// Баннер темы подхватывается сам: достаточно положить файл public/images/<id>-banner.webp
export const THEMES = data.themes.map((t) => ({
  ...t,
  banner: t.banner ?? (existsSync(`public/images/${t.id}-banner.webp`) ? `/images/${t.id}-banner.webp` : undefined),
}));

// Темы, доступные на языке, с переводом названия и описания.
export const themesFor = (lang) =>
  THEMES.filter((t) => (t.langs || ['en']).includes(lang)).map((t) => ({ ...t, ...((t.i18n && t.i18n[lang]) || {}) }));
