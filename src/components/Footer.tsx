import { Link } from 'react-router-dom';
import { business, routes } from '../data/business';
import { services } from '../data/services';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link className={styles.logo} to={routes.home}>
            Колесо М8
          </Link>
          <p>Автосервис, шиномонтаж и магазин автомасел в Мытищах.</p>
          <p>{business.legalNote}</p>
        </div>

        <div>
          <h2>Услуги</h2>
          <ul>
            {services.slice(0, 8).map((service) => (
              <li key={service.title}>
                <Link to={service.path}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Страницы</h2>
          <ul>
            <li>
              <Link to={routes.contacts}>Контакты</Link>
            </li>
            <li>
              <Link to={routes.privacy}>Политика конфиденциальности</Link>
            </li>
            <li>
              <Link to={routes.tire}>Шиномонтаж</Link>
            </li>
            <li>
              <Link to={routes.oil}>Замена масла</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Контакты</h2>
          <ul>
            <li>
              <a href={business.phoneHref}>{business.phone}</a>
            </li>
            <li>
              <a href={business.mapRouteHref} target="_blank" rel="noreferrer">
                {business.address}
              </a>
            </li>
            <li>{business.workTimeNote}</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>© {new Date().getFullYear()} Колесо М8. Мытищи, Индустриальная ул., 1А.</div>
    </footer>
  );
}
