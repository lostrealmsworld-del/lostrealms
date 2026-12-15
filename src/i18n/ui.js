// Interface texts per language. Add a language here when its section launches.
export const LANG_NAMES = { en: 'English', uk: 'Українська', ru: 'Русский', pl: 'Polski' };

export const UI = {
  en: {
    home: 'Home',
    annals: 'Annals',
    bestiary: 'Bestiary',
    play: 'Play',
    about: 'About',
    contact: 'Contact',
    privacy: 'Privacy',
    readNext: 'Read next',
    language: 'Language',
  },
};

export const t = (lang, key) => (UI[lang] && UI[lang][key]) || UI.en[key] || key;
