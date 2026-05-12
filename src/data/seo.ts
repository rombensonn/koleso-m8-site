import { business, routes, SITE_URL } from './business';
import type { FAQItem } from './faq';

export type SeoEntry = {
  path: string;
  title: string;
  description: string;
  h1: string;
};

export const seo: Record<string, SeoEntry> = {
  home: {
    path: routes.home,
    title: 'Автосервис и шиномонтаж в Мытищах — Колесо М8',
    description:
      'Колесо М8 в Мытищах: шиномонтаж, замена масла, магазин автомасел, кузовной ремонт, развал-схождение, хранение шин. Адрес: Индустриальная ул., 1А. Запись по телефону.',
    h1: 'Автосервис и шиномонтаж в Мытищах — Колесо М8',
  },
  tire: {
    path: routes.tire,
    title: 'Шиномонтаж в Мытищах — балансировка, вулканизация, хранение шин | Колесо М8',
    description:
      'Шиномонтаж в Мытищах на Индустриальной ул., 1А. Переобуть все колеса 1000–5600 ₽, балансировка, вулканизация, прокатка дисков, хранение шин. Запись по телефону.',
    h1: 'Шиномонтаж в Мытищах с балансировкой и записью',
  },
  service: {
    path: routes.service,
    title: 'Автосервис в Мытищах — ремонт ходовой, тормозов, электрики | Колесо М8',
    description:
      'Автосервис Колесо М8 в Мытищах: ремонт ходовой, тормозной системы, электрики, базовое ТО, обслуживание легковых и коммерческих авто. Запишитесь на сервис.',
    h1: 'Автосервис в Мытищах для легковых и коммерческих авто',
  },
  oil: {
    path: routes.oil,
    title: 'Замена масла в Мытищах и магазин автомасел | Колесо М8',
    description:
      'Замена масла в Мытищах. Магазин автомасел при автосервисе Колесо М8, подбор масла под автомобиль, бесплатная замена при покупке масла в магазине.',
    h1: 'Замена масла в Мытищах с подбором масла в магазине',
  },
  body: {
    path: routes.body,
    title: 'Кузовной ремонт и покраска авто в Мытищах | Колесо М8',
    description:
      'Кузовной ремонт, покраска авто, ремонт бамперов, полировка и малярные работы в Мытищах. Оставьте заявку, чтобы уточнить стоимость по автомобилю.',
    h1: 'Кузовной ремонт и покраска авто в Мытищах',
  },
  alignment: {
    path: routes.alignment,
    title: 'Развал-схождение в Мытищах | Колесо М8',
    description:
      'Развал-схождение в Мытищах для легковых автомобилей. Актуально после ремонта ходовой, сезонной смены колес и при неравномерном износе шин.',
    h1: 'Развал-схождение в Мытищах',
  },
  storage: {
    path: routes.storage,
    title: 'Хранение шин в Мытищах | Колесо М8',
    description:
      'Сезонное хранение шин в Мытищах вместе с шиномонтажом. Уточните условия хранения и запишитесь на переобувку колес.',
    h1: 'Хранение шин в Мытищах',
  },
  contacts: {
    path: routes.contacts,
    title: 'Контакты Колесо М8 — автосервис и шиномонтаж в Мытищах',
    description:
      'Телефон, адрес и маршрут до автосервиса Колесо М8: Мытищи, Индустриальная ул., 1А. Запись на шиномонтаж, замену масла и ремонт авто.',
    h1: 'Контакты автосервиса Колесо М8',
  },
  privacy: {
    path: routes.privacy,
    title: 'Политика конфиденциальности | Колесо М8',
    description:
      'Политика обработки персональных данных для заявок на сайте автосервиса и шиномонтажа Колесо М8 в Мытищах.',
    h1: 'Политика конфиденциальности',
  },
  thanks: {
    path: routes.thanks,
    title: 'Заявка отправлена | Колесо М8',
    description: 'Спасибо за заявку в автосервис Колесо М8. Администратор свяжется с вами в ближайшее время.',
    h1: 'Заявка отправлена',
  },
};

const normalizedSiteUrl = SITE_URL.endsWith('/') ? SITE_URL : `${SITE_URL}/`;

export const absoluteUrl = (path: string) =>
  new URL(path === '/' ? '' : path.replace(/^\/+/, ''), normalizedSiteUrl).toString();

export const baseAutoRepairSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: business.name,
  url: SITE_URL,
  telephone: business.phone,
  image: absoluteUrl('/images/og-koleso-m8.svg'),
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.streetAddress,
    addressLocality: business.city,
    addressRegion: business.region,
    addressCountry: business.country,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: business.ratingValue,
    ratingCount: business.ratingCount,
  },
  priceRange: business.priceRange,
  areaServed: business.city,
  serviceType: business.serviceTypes,
  paymentAccepted: ['Cash', 'Credit Card', 'Bank Transfer'],
};

export const createFaqSchema = (items: FAQItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

export const createBreadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const createServiceSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  areaServed: business.city,
  provider: {
    '@type': 'AutoRepair',
    name: business.name,
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: business.country,
    },
  },
  url: absoluteUrl(path),
});
