# Колесо М8 — сайт автосервиса и шиномонтажа в Мытищах

Готовый проект коммерческого сайта для «Колесо М8»: React + TypeScript + Vite на frontend и нативный PHP 8.2+ backend для заявок.

## Что внутри

- SEO-страницы: главная, шиномонтаж, автосервис, замена масла, кузовной ремонт, развал-схождение, хранение шин, контакты.
- React Router, React Helmet Async, JSON-LD, sitemap.xml, robots.txt.
- Static SEO snapshots после production build, чтобы страницы не были пустым SPA для поисковиков.
- Формы: быстрая заявка, обратный звонок, расчет стоимости.
- Backend: `/backend/lead.php`, `/backend/callback.php`, `/backend/estimate.php`.
- Anti-spam: honeypot, минимальное время заполнения, rate limit по IP, проверка телефона.
- Логирование заявок в `backend/storage/leads.json`.
- Email-уведомления и опциональная отправка в Telegram.

## Установка frontend

```bash
cd koleso-m8-site
npm install
npm run dev
```

Vite запустит сайт на `http://localhost:5173`.

## Backend локально

PHP backend можно запустить отдельным сервером:

```bash
cd koleso-m8-site
php -S localhost:8080
```

В `vite.config.ts` уже настроен proxy `/backend` на `http://localhost:8080`, поэтому формы в dev-режиме будут отправляться на PHP.

## Настройка email и Telegram

1. Скопируйте файл:

```bash
cp backend/config/env.example.php backend/config/env.php
```

2. Укажите реальные значения:

```php
return [
    'SITE_DOMAIN' => 'https://your-domain.ru',
    'ADMIN_EMAIL' => 'mail@example.ru',
    'TELEGRAM_BOT_TOKEN' => '',
    'TELEGRAM_CHAT_ID' => '',
    'MAIL_FROM' => 'no-reply@your-domain.ru',
    'CORS_ALLOWED_ORIGIN' => 'https://your-domain.ru',
];
```

Если `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` пустые, Telegram-уведомления просто не отправляются.

## Production build

```bash
npm run build
```

Команда выполняет `vite build`, затем `scripts/prerender.mjs` создает статические HTML-снимки для SEO-страниц в `dist/`.

## Домен, canonical, sitemap

По умолчанию используется `https://koleso-m8.ru`. Перед запуском замените домен:

- `src/data/business.ts` — `SITE_URL`
- `public/sitemap.xml`
- `public/robots.txt`
- `scripts/prerender.mjs` — `siteUrl`
- `backend/config/env.php` — `SITE_DOMAIN`, `CORS_ALLOWED_ORIGIN`, `MAIL_FROM`

## Карта

В компоненте `src/components/MapBlock.tsx` стоит iframe с поиском Яндекс.Карт по адресу. После получения точного кода вставки из карточки организации замените `src` iframe на официальный код карты.

## Шрифты

В `src/styles/typography.scss` подключены:

- `/public/fonts/Miratrix.woff2`
- `/public/fonts/Manrope.woff2`

В проект уже положен Manrope для основного текста. В `Miratrix.woff2` сейчас лежит Unbounded как открытый fallback display-шрифт; если есть лицензированный Miratrix, замените этот файл без изменения CSS.

## Хранилище заявок

- `backend/storage/leads.json` — последние заявки.
- `backend/storage/rate-limit.json` — технический rate limit по IP.

Убедитесь, что PHP-процесс имеет права на запись в `backend/storage`.

## Деплой

1. Соберите frontend: `npm run build`.
2. Разместите содержимое `dist/` в публичной директории сайта.
3. Разместите папку `backend/` так, чтобы endpoint’ы были доступны по `/backend/*.php`.
4. Настройте rewrite на статические HTML-страницы из `dist/` и fallback на `dist/index.html`.
5. Проверьте отправку форм, права на `backend/storage` и почтовую функцию `mail()` на сервере.

## Важно по контенту

Время работы не выдумано: на сайте указано «Уточните время работы по телефону». Реальные фото сервиса, работ и магазина масел можно заменить в `public/images/` без изменения компонентов.
