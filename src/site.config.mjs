// ГЛАВНЫЙ ФАЙЛ НАСТРОЕК. Название и адрес меняются здесь, в одном месте.
export const SITE = {
  name: 'Realms',                          // рабочее название, сменим позже
  tagline: 'Dark myths, forgotten worlds and the people who lived in them.',
  url: 'https://realms.pages.dev',         // замени на свой адрес после первого деплоя
  defaultLang: 'en',
  langs: ['en'],                           // потом добавим 'ru', 'pl'
};

// Темы портала. active:false = показывается как «скоро».
export const THEMES = [
  { id: 'vikings', title: 'Vikings', blurb: 'Longships, gods and the ash-grey north.', active: true },
  { id: 'pirates', title: 'Pirates', blurb: 'Black flags, storms and buried silver.', active: false },
  { id: 'cowboys', title: 'Cowboys', blurb: 'Dust, rails and the last frontier.', active: false },
];
