import { Breadcrumbs } from '../components/Breadcrumbs';
import EstimateForm from '../components/EstimateForm';
import { FAQ } from '../components/FAQ';
import { Hero } from '../components/Hero';
import { MapBlock } from '../components/MapBlock';
import { PriceTable } from '../components/PriceTable';
import { Seo } from '../components/Seo';
import { ServiceProcess } from '../components/ServiceProcess';
import { business, routes } from '../data/business';
import { faq } from '../data/faq';
import { prices } from '../data/prices';
import { createBreadcrumbSchema, createFaqSchema, createServiceSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';
import { assetPath } from '../utils/paths';

export default function TireServicePage() {
  const page = seo.tire;
  const breadcrumbs = [
    { name: 'Главная', path: routes.home },
    { name: 'Шиномонтаж', path: routes.tire },
  ];

  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        canonical={page.path}
        structuredData={[
          createServiceSchema('Шиномонтаж в Мытищах', page.description, page.path),
          createBreadcrumbSchema(breadcrumbs),
          createFaqSchema(faq.slice(0, 8)),
        ]}
      />
      <Hero title={page.h1} subtitle="Переобувка, балансировка, вулканизация, ремонт проколов, прокатка дисков, утилизация и хранение шин в Мытищах." compact />
      <section className={styles.sectionTight}>
        <Breadcrumbs items={breadcrumbs} />
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Шиномонтаж</span>
          <h2>Переобуть все колеса: 1000–5600 ₽</h2>
          <p>Уточните стоимость до визита: цена зависит от радиуса, автомобиля и дополнительных работ.</p>
        </div>
        <div className={styles.gridTwo}>
          <div className={styles.panel}>
            <h3>Что можно сделать</h3>
            <ul className={styles.list}>
              <li>Сезонная смена колес</li>
              <li>Балансировка колес</li>
              <li>Вулканизация и ремонт проколов</li>
              <li>Прокатка дисков</li>
              <li>Утилизация шин</li>
              <li>Сезонное хранение шин</li>
            </ul>
            <div className={styles.routeCta}>
              <a className="button" href="#estimate">
                Записаться на шиномонтаж
              </a>
              <a className="buttonSecondary" href={business.phoneHref}>
                Позвонить
              </a>
            </div>
          </div>
          <div className={styles.imageCard}>
            <img src={assetPath('/images/service-placeholder.svg')} width="560" height="390" alt="Балансировка колес в Мытищах" loading="lazy" />
            <p>Замените на реальные фото зоны шиномонтажа Колесо М8.</p>
          </div>
        </div>
      </section>
      <section className={styles.section} id="prices">
        <PriceTable items={prices.slice(0, 5)} />
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <h2>Как проходит запись</h2>
        </div>
        <ServiceProcess />
      </section>
      <section className={styles.estimate}>
        <EstimateForm />
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <h2>FAQ по шиномонтажу</h2>
        </div>
        <FAQ items={faq.slice(0, 8)} />
      </section>
      <MapBlock showForm={false} />
    </>
  );
}
