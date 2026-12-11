# Каркас сайта (рабочее название Realms)

Всё бесплатно. Делаем на ноутбуке, один раз.

## Шаг 1. Загрузить файлы на GitHub
1. Распакуй архив.
2. Открой свой приватный репозиторий на github.com, нажми Add file, затем Upload files.
3. Перетащи в окно ВСЁ СОДЕРЖИМОЕ распакованной папки (файлы и папки внутри, а не саму папку).
4. Внизу нажми Commit changes.

## Шаг 2. Опубликовать на Cloudflare
1. В Cloudflare: Workers & Pages, затем Create, затем Pages, затем Connect to Git.
2. Выбери этот репозиторий.
3. Framework preset: Astro. Build command: npm run build. Output directory: dist.
4. Нажми Save and Deploy. Через 1-2 минуты сайт будет по адресу вида имя.pages.dev.
(Интерфейс Cloudflare иногда меняется. Если пункты называются иначе, пришли мне скриншот.)

## Шаг 3. Прописать свой адрес
Открой в GitHub файл src/site.config.mjs, нажми карандаш, замени строку url на свой адрес (https://имя.pages.dev), нажми Commit changes.

## Шаг 4. Включить админку
1. Открой в GitHub файл public/admin/config.yml, в строке repo впиши свои логин/репозиторий. Commit.
2. На GitHub: Settings (профиля), Developer settings, Personal access tokens, Fine-grained tokens. Создай токен только для этого репозитория, права: Contents = Read and write.
3. Открой адрес-сайта/admin/ и войди через токен. Дальше пиши статьи там.

## Где что менять
- Название, слоган, список тем и языков: src/site.config.mjs
- Цвета и шрифты каждой темы: src/styles/global.css (блоки [data-theme=...])
- Статьи: через /admin или файлы в src/content/articles

## Обновление v2 (картинки и служебные страницы)
Загрузка та же: распаковать, перетащить ВСЁ содержимое в репозиторий, Commit changes. Одноимённые файлы заменятся сами.
Что нового: баннер, текстура и разделитель в теме викингов, страницы About, Contact, Privacy, адрес сайта уже вписан.
После загрузки: в src/site.config.mjs впиши в строку email почту проекта (она покажется на странице Contact), а текст About и Privacy проверь и поправь под себя.
