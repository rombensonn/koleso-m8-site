import { Breadcrumbs } from '../components/Breadcrumbs';
import EstimateForm from '../components/EstimateForm';
import { Hero } from '../components/Hero';
import { MapBlock } from '../components/MapBlock';
import { Seo } from '../components/Seo';
import { business, routes } from '../data/business';
import { createBreadcrumbSchema, createServiceSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';
import { assetPath } from '../utils/paths';

export default function OilChangePage() {
  const page = seo.oil;
  const breadcrumbs = [
    { name: 'Главная', path: routes.home },
    { name: 'Замена масла', path: routes.oil },
  ];

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} structuredData={[createServiceSchema('Замена масла в Мытищах', page.description, page.path), createBreadcrumbSchema(breadcrumbs)]} />
      <Hero title={page.h1} subtitle="Купите масло в магазине при сервисе и замените его на месте. Подскажем по маслу, фильтрам и расходникам." compact />
      <section className={styles.sectionTight}>
        <Breadcrumbs items={breadcrumbs} />
      </section>
      <section className={styles.section}>
        <div className={styles.gridTwo}>
          <div className={styles.panel}>
            <span className="eyebrow">Масло + сервис</span>
            <h2>Бесплатная замена масла при покупке масла в магазине</h2>
            <p className={styles.placeholderText}>Условия бесплатной замены уточняйте по телефону. Клиенты в отзывах отмечают выбор автомасел, выгодные цены и удобство сервиса в одном месте.</p>
            <ul className={styles.list}>
              <li>Подбор масла под автомобиль</li>
              <li>Масляный фильтр и расходники</li>
              <li>Магазин автомасел при сервисе</li>
              <li>Можно оплатить удобным способом</li>
            </ul>
            <div className={styles.routeCta}>
              <a className="button" href="#estimate">
                Записаться на замену масла
              </a>
              <a className="buttonSecondary" href={business.phoneHref}>
                Позвонить
              </a>
            </div>
          </div>
          <div className={styles.imageCard}>
            <img src={assetPath('/images/oil-placeholder.svg')} width="560" height="390" alt="Магазин автомасел Колесо М8" loading="lazy" />
            <p>Замените на реальные фото витрины масел или зоны сервиса.</p>
          </div>
        </div>
      </section>
      <section className={styles.estimate}>
        <EstimateForm />
      </section>
      <MapBlock showForm={false} />
    </>
  );
}
