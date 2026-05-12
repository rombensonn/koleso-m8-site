import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { business, routes } from '../data/business';
import { seo } from '../data/seo';
import styles from '../styles/sections.module.scss';

export default function ThanksPage() {
  const page = seo.thanks;

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} noindex />
      <section className={styles.finalCta}>
        <div>
          <span className="eyebrow">Спасибо</span>
          <h1>{page.h1}</h1>
          <p>Мы получили вашу заявку. Администратор свяжется с вами в ближайшее время, чтобы уточнить автомобиль, услугу и удобное время записи.</p>
        </div>
        <div className={styles.ctaActions}>
          <a className="button" href={business.phoneHref}>
            Позвонить сейчас
          </a>
          <Link className="buttonSecondary" to={routes.home}>
            Вернуться на главную
          </Link>
          <a className="buttonGhost" href={business.mapRouteHref} target="_blank" rel="noreferrer">
            Построить маршрут
          </a>
        </div>
      </section>
    </>
  );
}
