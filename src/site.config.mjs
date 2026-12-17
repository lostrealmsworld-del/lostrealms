// Название, слоган, адрес и темы лежат в src/data/site.json
// и редактируются в админке (раздел «Настройки сайта»).
import { existsSync } from 'node:fs';
import data from './data/site.json';

export const SITE = {
  name: data.name,
  tagline: data.tagline,
  url: data.url,
  email: '',
  defaultLang: 'en',
  langs: ['en'], // потом добавим 'uk', 'ru', 'pl'
};

// Баннер темы подхватывается сам: достаточно положить файл public/images/<id>-banner.webp
export const THEMES = data.themes.map((t) => ({
  ...t,
  banner: t.banner ?? (existsSync(`public/images/${t.id}-banner.webp`) ? `/images/${t.id}-banner.webp` : undefined),
}));
