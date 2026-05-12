import { Breadcrumbs } from '../components/Breadcrumbs';
import EstimateForm from '../components/EstimateForm';
import { Hero } from '../components/Hero';
import { MapBlock } from '../components/MapBlock';
import { Seo } from '../components/Seo';
import { business, routes } from '../data/business';
import { createBreadcrumbSchema, createServiceSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';

export default function WheelAlignmentPage() {
  const page = seo.alignment;
  const breadcrumbs = [
    { name: 'Главная', path: routes.home },
    { name: 'Развал-схождение', path: routes.alignment },
  ];

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} structuredData={[createServiceSchema('Развал-схождение в Мытищах', page.description, page.path), createBreadcrumbSchema(breadcrumbs)]} />
      <Hero title={page.h1} subtitle="Запишитесь на развал-схождение, если машину ведет в сторону, резина стирается неравномерно или недавно был ремонт ходовой." compact />
      <section className={styles.sectionTight}>
        <Breadcrumbs items={breadcrumbs} />
      </section>
      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Когда нужно</span>
          <h2>Развал-схождение помогает сохранить управляемость и ресурс шин</h2>
        </div>
        <div className={styles.grid}>
          {[
            ['После ремонта ходовой', 'Проверьте углы установки колес после работ по подвеске.'],
            ['После сезонной смены колес', 'Актуально, если есть сомнения по поведению автомобиля.'],
            ['Машину ведет в сторону', 'Один из частых поводов записаться на проверку.'],
            ['Резина стирается неравномерно', 'Лучше уточнить причину до следующего сезона.'],
            ['Перед дальней поездкой', 'Можно совместить с сервисным осмотром.'],
            ['После удара в яму', 'Если изменилось поведение автомобиля, стоит проверить геометрию.'],
          ].map(([title, text]) => (
            <article className={styles.panel} key={title}>
              <h3>{title}</h3>
              <p className={styles.placeholderText}>{text}</p>
            </article>
          ))}
        </div>
        <div className={styles.routeCta}>
          <a className="button" href="#estimate">
            Записаться
          </a>
          <a className="buttonSecondary" href={business.phoneHref}>
            Позвонить
          </a>
        </div>
      </section>
      <section className={styles.estimate}>
        <EstimateForm />
      </section>
      <MapBlock showForm={false} />
    </>
  );
}
