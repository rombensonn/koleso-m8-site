import { Breadcrumbs } from '../components/Breadcrumbs';
import EstimateForm from '../components/EstimateForm';
import { Hero } from '../components/Hero';
import { MapBlock } from '../components/MapBlock';
import { Seo } from '../components/Seo';
import { business, routes } from '../data/business';
import { createBreadcrumbSchema, createServiceSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';
import { assetPath } from '../utils/paths';

export default function TireStoragePage() {
  const page = seo.storage;
  const breadcrumbs = [
    { name: 'Главная', path: routes.home },
    { name: 'Хранение шин', path: routes.storage },
  ];

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} structuredData={[createServiceSchema('Хранение шин в Мытищах', page.description, page.path), createBreadcrumbSchema(breadcrumbs)]} />
      <Hero title={page.h1} subtitle="Уточните условия сезонного хранения шин и запишитесь на переобувку без отдельного поиска места для комплекта." compact />
      <section className={styles.sectionTight}>
        <Breadcrumbs items={breadcrumbs} />
      </section>
      <section className={styles.section}>
        <div className={styles.gridTwo}>
          <div className={styles.panel}>
            <span className="eyebrow">Сезонное хранение</span>
            <h2>Удобно вместе с шиномонтажом</h2>
            <p className={styles.placeholderText}>Оставьте заявку, чтобы уточнить условия и стоимость хранения комплекта шин.</p>
            <ul className={styles.list}>
              <li>Не нужно искать отдельное место для резины</li>
              <li>Можно совместить с сезонной переобувкой</li>
              <li>Администратор уточнит условия хранения</li>
              <li>Запись заранее помогает быстрее пройти сезон</li>
            </ul>
            <div className={styles.routeCta}>
              <a className="button" href="#estimate">
                Уточнить условия хранения
              </a>
              <a className="buttonSecondary" href={business.phoneHref}>
                Позвонить
              </a>
            </div>
          </div>
          <div className={styles.imageCard}>
            <img src={assetPath('/images/service-placeholder.svg')} width="560" height="390" alt="Хранение шин в Мытищах" loading="lazy" />
            <p>Замените на реальные фото зоны хранения шин.</p>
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
