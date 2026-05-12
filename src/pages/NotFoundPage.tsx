import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { business, routes } from '../data/business';
import styles from '../styles/sections.module.scss';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Страница не найдена | Колесо М8" description="Страница не найдена. Вернитесь на главную Колесо М8 или позвоните в сервис." canonical="/404" noindex />
      <section className={styles.finalCta}>
        <div>
          <span className="eyebrow">404</span>
          <h1>Страница не найдена</h1>
          <p>Возможно, адрес изменился. Можно вернуться на главную, позвонить в сервис или построить маршрут.</p>
        </div>
        <div className={styles.ctaActions}>
          <Link className="button" to={routes.home}>
            На главную
          </Link>
          <a className="buttonSecondary" href={business.phoneHref}>
            Позвонить
          </a>
        </div>
      </section>
    </>
  );
}
