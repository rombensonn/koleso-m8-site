import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');
const templatePath = join(dist, 'index.html');
const siteUrl = process.env.SITE_URL ?? 'https://koleso-m8.ru';
const normalizedSiteUrl = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;

const pages = [
  {
    path: '/',
    title: 'Автосервис и шиномонтаж в Мытищах — Колесо М8',
    description:
      'Колесо М8 в Мытищах: шиномонтаж, замена масла, магазин автомасел, кузовной ремонт, развал-схождение, хранение шин. Адрес: Индустриальная ул., 1А. Запись по телефону.',
    h1: 'Автосервис и шиномонтаж в Мытищах — Колесо М8',
  },
  {
    path: '/shinomontazh-mytishchi',
    title: 'Шиномонтаж в Мытищах — балансировка, вулканизация, хранение шин | Колесо М8',
    description:
      'Шиномонтаж в Мытищах на Индустриальной ул., 1А. Переобуть все колеса 1000–5600 ₽, балансировка, вулканизация, прокатка дисков, хранение шин. Запись по телефону.',
    h1: 'Шиномонтаж в Мытищах с балансировкой и записью',
  },
  {
    path: '/avtoservis-mytishchi',
    title: 'Автосервис в Мытищах — ремонт ходовой, тормозов, электрики | Колесо М8',
    description:
      'Автосервис Колесо М8 в Мытищах: ремонт ходовой, тормозной системы, электрики, базовое ТО, обслуживание легковых и коммерческих авто. Запишитесь на сервис.',
    h1: 'Автосервис в Мытищах для легковых и коммерческих авто',
  },
  {
    path: '/zamena-masla-mytishchi',
    title: 'Замена масла в Мытищах и магазин автомасел | Колесо М8',
    description:
      'Замена масла в Мытищах. Магазин автомасел при автосервисе Колесо М8, подбор масла под автомобиль, бесплатная замена при покупке масла в магазине.',
    h1: 'Замена масла в Мытищах с подбором масла в магазине',
  },
  {
    path: '/kuzovnoy-remont-pokraska-mytishchi',
    title: 'Кузовной ремонт и покраска авто в Мытищах | Колесо М8',
    description:
      'Кузовной ремонт, покраска авто, ремонт бамперов, полировка и малярные работы в Мытищах. Оставьте заявку, чтобы уточнить стоимость по автомобилю.',
    h1: 'Кузовной ремонт и покраска авто в Мытищах',
  },
  {
    path: '/razval-shozhdenie-mytishchi',
    title: 'Развал-схождение в Мытищах | Колесо М8',
    description:
      'Развал-схождение в Мытищах для легковых автомобилей. Актуально после ремонта ходовой, сезонной смены колес и при неравномерном износе шин.',
    h1: 'Развал-схождение в Мытищах',
  },
  {
    path: '/hranenie-shin-mytishchi',
    title: 'Хранение шин в Мытищах | Колесо М8',
    description:
      'Сезонное хранение шин в Мытищах вместе с шиномонтажом. Уточните условия хранения и запишитесь на переобувку колес.',
    h1: 'Хранение шин в Мытищах',
  },
  {
    path: '/contacts',
    title: 'Контакты Колесо М8 — автосервис и шиномонтаж в Мытищах',
    description:
      'Телефон, адрес и маршрут до автосервиса Колесо М8: Мытищи, Индустриальная ул., 1А. Запись на шиномонтаж, замену масла и ремонт авто.',
    h1: 'Контакты автосервиса Колесо М8',
  },
  {
    path: '/privacy',
    title: 'Политика конфиденциальности | Колесо М8',
    description:
      'Политика обработки персональных данных для заявок на сайте автосервиса и шиномонтажа Колесо М8 в Мытищах.',
    h1: 'Политика конфиденциальности',
    noindex: true,
  },
  {
    path: '/thanks',
    title: 'Заявка отправлена | Колесо М8',
    description: 'Спасибо за заявку в автосервис Колесо М8. Администратор свяжется с вами в ближайшее время.',
    h1: 'Заявка отправлена',
    noindex: true,
  },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function snapshot(page) {
  return `
      <main class="seo-snapshot">
        <h1>${escapeHtml(page.h1)}</h1>
        <p>${escapeHtml(page.description)}</p>
        <ul>
          <li>Адрес: Мытищи, Индустриальная ул., 1А</li>
          <li>Телефон: +7 (968) 428-31-28</li>
          <li>Услуги: шиномонтаж, замена масла, автосервис, кузовной ремонт, развал-схождение, хранение шин</li>
          <li>Переобуть все колеса: 1000–5600 ₽</li>
        </ul>
      </main>`;
}

function inject(template, page) {
  const canonical = new URL(page.path === '/' ? '' : page.path.replace(/^\/+/, ''), normalizedSiteUrl).toString();
  let html = template
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/g, '')
    .replace(/\s*<meta name="robots" content="noindex, nofollow"\s*\/?>/g, '')
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`);

  html = html.replace('</head>', `    <link rel="canonical" href="${canonical}" />\n${page.noindex ? '    <meta name="robots" content="noindex, nofollow" />\n' : ''}  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${snapshot(page)}\n    </div>`);
  return html;
}

const template = await readFile(templatePath, 'utf8');

for (const page of pages) {
  const output = inject(template, page);
  const file = page.path === '/' ? templatePath : join(dist, page.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, output, 'utf8');
}

console.log(`Prerendered ${pages.length} SEO snapshots.`);
