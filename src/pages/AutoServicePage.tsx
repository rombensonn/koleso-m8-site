import { Breadcrumbs } from '../components/Breadcrumbs';
import EstimateForm from '../components/EstimateForm';
import { Hero } from '../components/Hero';
import { MapBlock } from '../components/MapBlock';
import { Seo } from '../components/Seo';
import { ServiceProcess } from '../components/ServiceProcess';
import { business, routes } from '../data/business';
import { createBreadcrumbSchema, createServiceSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';

export default function AutoServicePage() {
  const page = seo.service;
  const breadcrumbs = [
    { name: 'Главная', path: routes.home },
    { name: 'Автосервис', path: routes.service },
  ];

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} structuredData={[createServiceSchema('Автосервис в Мытищах', page.description, page.path), createBreadcrumbSchema(breadcrumbs)]} />
      <Hero title={page.h1} subtitle="ТО, ходовая, тормозная система, электрика и полное сервисное обслуживание с согласованием работ до начала ремонта." compact />
      <section className={styles.sectionTight}>
        <Breadcrumbs items={breadcrumbs} />
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Сервис</span>
          <h2>Понятный порядок работ без лишней неопределенности</h2>
          <p>Администратор уточнит задачу, автомобиль и удобное время. Ориентир по стоимости можно обсудить до визита.</p>
        </div>
        <div className={styles.gridTwo}>
          <div className={styles.panel}>
            <h3>Основные работы</h3>
            <ul className={styles.list}>
              <li>Базовое и полное сервисное обслуживание</li>
              <li>Ремонт ходовой части</li>
              <li>Ремонт тормозной системы</li>
              <li>Ремонт электрики</li>
              <li>Запчасти для иномарок и легковых автомобилей</li>
              <li>Легковые и коммерческие автомобили</li>
            </ul>
          </div>
          <div className={styles.panel}>
            <h3>Марки авто</h3>
            <div className={styles.brandGrid}>
              {business.brands.slice(0, 24).map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <h2>Как проходит обслуживание</h2>
        </div>
        <ServiceProcess />
      </section>
      <section className={styles.estimate}>
        <EstimateForm />
      </section>
      <MapBlock showForm={false} />
    </>
  );
}
