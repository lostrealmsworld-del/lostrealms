# HANDOFF: Myth Autopsy (состояние проекта на 21 декабря 2026)

Файл для продолжения работы в новом чате. Секретов здесь нет (репозиторий публичный).

## Что это
Бесплатный сайт «Myth Autopsy» («вскрытие мифов», слоган: We dissect the myths of history. Cause of death included.). Адрес: https://myth-autopsy.pages.dev. Аудитория: англоязычная, затем украинская. Голос: сухой тёмный юмор, факты всегда первыми (см. STYLE.md).

## Техника
- Astro (статика) + Cloudflare Pages, автодеплой из ветки `main` этого репозитория (lostrealmsworld-del/lostrealms). Pages-проект: `myth-autopsy`.
- Pages Functions: `functions/api/contact.js` (форма, Turnstile + D1), `functions/inbox/index.js` (закрытый ящик, пароль в env INBOX_PASSWORD). База D1: `myth-autopsy-inbox`, таблица `messages`.
- Аналитика: Cloudflare Web Analytics (токен в `src/layouts/Base.astro`). Google Search Console: сайт подтверждён (meta-тег в Base), Bing подтверждён (`BingSiteAuth.xml`).
- Админка Sveltia CMS: `/admin/` (вход по токену GitHub, создаёт сам пользователь). Пункт управления сообщениями: `/inbox/`.
- Настройки сайта и тем: `src/data/site.json` (у каждой темы: id, title, blurb, active, langs, i18n.uk, banner). Языки сайта: `SITE.langs` в `src/site.config.mjs` (сейчас `['en']`).
- Строки интерфейса: `src/i18n/ui.js` (en, uk).

## Контент (`src/content/articles/*.md`)
Поля: title, description (в кавычках, если есть двоеточие!), lang, theme, kind (autopsy | annals | bestiary), order (для анналов), date, slug, image, imageAlt, draft, translationKey.
- Картинка подхватывается сама: `public/images/<slug>.webp` (1344x756). Баннер темы: `public/images/<theme>-banner.webp`.
- Викинги (только en): 3 «Вскрытия», 6 глав «Анналов», 5 карточек бестиария.
- Славяне (en): 4 «Вскрытия», 5 бестиария, 2 главы «Анналов». Украинские переводы всех 11 лежат как `uk-*.md` (lang: uk, тот же slug) и скрыты, пока `uk` не включён в `SITE.langs`. В украинских статьях заголовки «Швидкі факти» и «Вердикт» пишутся HTML-тегом `<h2 id="quick-facts">` / `<h2 id="verdict">` (от этих id зависит оформление).
- Игры: «Вердикт дня» (`src/data/claims.json`, `claims-2.json`, `claims-extra/*.json`), генератор викингских имён, квиз «Какой ты славянский дух». Хабы: `/en/play/`, `/en/annals/`, `/en/bestiary/`.

## Подводные камни (важно)
1. `push_files` перезаписывает файл целиком. Бинарные файлы (картинки) через коннектор нельзя: пользователь загружает их в `public/images` через веб-интерфейс GitHub.
2. Двоеточие в `description` без кавычек ломает сборку.
3. Список проверен ошибкой: id статьи = имя файла (`generateId` в `src/content.config.ts`). Раньше id брался из `slug`, и переводы перезаписывали английские страницы. Это исправлено, но не ломать.
4. В админке (`public/admin/config.yml`) в коллекции настроек нет полей `langs`, `i18n`, `taglines` и `order`/`kind`/`translationKey` для статей. Если редактировать `site.json` через админку, эти ключи могут потеряться. Сначала добавить поля в config.yml.
5. Нельзя начинать публичные документы с паролями и токенами.

## Как работать
- Репозиторий можно скачать в контейнер для тестовой сборки: `curl -sL https://codeload.github.com/lostrealmsworld-del/lostrealms/tar.gz/refs/heads/main | tar xz --strip-components=1`, потом `npm install` и `npm run build`.
- Деплой проверяется через Cloudflare API: список deployments проекта `myth-autopsy`, при ошибке — логи деплоя. Сайт по HTTP из контейнера не открыть.

## Следующие шаги
1. Запуск украинской версии: локализовать about / contact / privacy / play-хаб / «Вердикт дня» (славянские утверждения на uk) / квиз; генератор имён оставить только en. Потом включить `uk` в `SITE.langs`, собрать в контейнере и проверить вывод.
2. Индексация: карта `sitemap-index.xml` в Search Console давала ошибку «не удалось обработать», добавлен запасной `sitemap.xml`; проверить статус, запросить индексирование для `/en/`, сделать внешние ссылки (описания каналов, профиль GitHub).
3. Картинки: сверить `public/images` со списком статей и напомнить, каких не хватает; баннер `slavs-banner.webp` уже есть.
4. Контент: кельты (тема `celts`, пока `active: false`), больше глав «Анналов», больше карточек бестиария, новые утверждения для «Вердикта дня».
5. Раздача: видео для канала о легендах и чудовищах (только после готовности сайта, по решению пользователя).
6. Мелкие доработки: шрифты с собственного хостинга (GDPR), подписка по почте, предупреждение про ИИ на странице About (на решение пользователя), собственный домен .com после первых доходов (нужен для рекламы).
