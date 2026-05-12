import { BeforeAfterBlock } from '../components/BeforeAfterBlock';
import { Breadcrumbs } from '../components/Breadcrumbs';
import EstimateForm from '../components/EstimateForm';
import { Hero } from '../components/Hero';
import { MapBlock } from '../components/MapBlock';
import { Seo } from '../components/Seo';
import { routes } from '../data/business';
import { createBreadcrumbSchema, createServiceSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';

export default function BodyRepairPage() {
  const page = seo.body;
  const breadcrumbs = [
    { name: 'Главная', path: routes.home },
    { name: 'Кузовной ремонт и покраска', path: routes.body },
  ];

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} structuredData={[createServiceSchema('Кузовной ремонт и покраска авто в Мытищах', page.description, page.path), createBreadcrumbSchema(breadcrumbs)]} />
      <Hero title={page.h1} subtitle="Покраска автомобиля, покраска капота, ремонт пластиковых бамперов, полировка, аэрография и малярные работы." compact />
      <section className={styles.sectionTight}>
        <Breadcrumbs items={breadcrumbs} />
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Кузовные работы</span>
          <h2>Предварительная оценка по описанию или фото</h2>
          <p>Финальная стоимость кузовного ремонта обычно определяется после осмотра автомобиля.</p>
        </div>
        <div className={styles.gridTwo}>
          <div className={styles.panel}>
            <h3>Работы</h3>
            <ul className={styles.list}>
              <li>Кузовной ремонт</li>
              <li>Покраска автомобиля и отдельных деталей</li>
              <li>Покраска капота</li>
              <li>Ремонт пластиковых бамперов</li>
              <li>Полировка</li>
              <li>Аэрография</li>
            </ul>
            <div className={styles.routeCta}>
              <a className="button" href="#estimate">
                Оценить стоимость по фото
              </a>
            </div>
          </div>
          <BeforeAfterBlock />
        </div>
      </section>
      <section className={styles.estimate}>
        <EstimateForm />
      </section>
      <MapBlock showForm={false} />
    </>
  );
}
