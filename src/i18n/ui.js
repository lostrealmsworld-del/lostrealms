// Interface texts per language. A language is switched on in src/site.config.mjs (langs).
export const LANG_NAMES = { en: 'English', uk: 'Українська', ru: 'Русский', pl: 'Polski' };

// Ukrainian plural: 1 / 2-4 / 5+
const pl = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c);

const en = {
  home: 'Home', annals: 'Annals', bestiary: 'Bestiary', play: 'Play', about: 'About', contact: 'Contact', privacy: 'Privacy',
  readNext: 'Read next', language: 'Language', latest: 'Latest', noArticles: 'No articles yet.', soon: 'Opening soon.',
  stories: 'Stories', explore: 'Explore', noStories: 'Nothing here yet. The first articles are on the way.',
  kind_autopsy: 'Myth Autopsy', kind_annals: 'The Annals', kind_bestiary: 'Bestiary', chapter: 'Chapter',
  annalsTitle: 'The Annals',
  annalsLead: 'Myths and legends retold by a tired mercenary scribe who writes things down and does not believe them. Read in order.',
  annalsDesc: 'Myths and legends retold in a grim voice by a tired mercenary scribe. Read them in order.',
  annalsEmpty: 'The first chapters are on the way.',
  bestiaryTitle: 'Bestiary',
  bestiaryLead: 'A field guide to the monsters of myth: what the sources say, what was added later, and how to survive.',
  bestiaryDesc: 'A field guide to the monsters of myth: what the sources say, what was added later, and how to survive.',
  bestiaryEmpty: 'The first entries are on the way.',
  annalsCard: (n) => `${n} retold ${n === 1 ? 'legend' : 'legends'}, read in order.`,
  bestiaryCard: (n) => `${n} ${n === 1 ? 'creature' : 'creatures'} dissected.`,
};

const uk = {
  home: 'Головна', annals: 'Літопис', bestiary: 'Бестіарій', play: 'Ігри', about: 'Про сайт', contact: 'Контакти', privacy: 'Конфіденційність',
  readNext: 'Читайте далі', language: 'Мова', latest: 'Новинки', noArticles: 'Статей поки немає.', soon: 'Скоро відкриємо.',
  stories: 'Статті', explore: 'Досліджуйте', noStories: 'Поки що порожньо. Перші статті вже в дорозі.',
  kind_autopsy: 'Розтин міфу', kind_annals: 'Літопис', kind_bestiary: 'Бестіарій', chapter: 'Розділ',
  annalsTitle: 'Літопис',
  annalsLead: 'Міфи й легенди у переказі втомленого найманого писаря, який все записує й нічому не вірить. Читайте за порядком.',
  annalsDesc: 'Міфи та легенди у похмурому переказі втомленого писаря-найманця. Читайте за порядком.',
  annalsEmpty: 'Перші розділи вже в дорозі.',
  bestiaryTitle: 'Бестіарій',
  bestiaryLead: 'Польовий довідник чудовись міфів: що кажуть джерела, що додали пізніше і як вижити.',
  bestiaryDesc: 'Польовий довідник чудовись міфів: що кажуть джерела, що додали пізніше і як вижити.',
  bestiaryEmpty: 'Перші записи вже в дорозі.',
  annalsCard: (n) => `${n} ${pl(n, 'переказана легенда', 'переказані легенди', 'переказаних легенд')}, читайте за порядком.`,
  bestiaryCard: (n) => `${n} ${pl(n, 'створіння', 'створіння', 'створінь')} розібрано.`,
};

export const UI = { en, uk };

export const t = (lang, key) => (UI[lang] && UI[lang][key]) || UI.en[key] || key;
