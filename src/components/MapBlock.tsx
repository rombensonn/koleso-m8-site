import { SvgIcon } from '../assets/icons';
import { business } from '../data/business';
import CallbackForm from './CallbackForm';
import styles from './MapBlock.module.scss';

type MapBlockProps = {
  showForm?: boolean;
};

export function MapBlock({ showForm = true }: MapBlockProps) {
  const map = (
    <div className={styles.map} aria-label="Карта проезда к Колесо М8">
      <div className={styles.yandexBadge}>
        <strong>Яндекс Карты</strong>
        <span>{business.address}</span>
      </div>
      <iframe
        title="Яндекс Карты: Колесо М8, Мытищи, Индустриальная ул., 1А"
        src="https://yandex.ru/map-widget/v1/?mode=search&text=%D0%9A%D0%BE%D0%BB%D0%B5%D1%81%D0%BE%20%D0%9C8%2C%20%D0%9C%D1%8B%D1%82%D0%B8%D1%89%D0%B8%2C%20%D0%98%D0%BD%D0%B4%D1%83%D1%81%D1%82%D1%80%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F%20%D1%83%D0%BB.%2C%201%D0%90&z=16"
        width="600"
        height="520"
        loading="lazy"
      />
    </div>
  );

  return (
    <section className={styles.mapBlock} id="contacts">
      <div className={styles.info}>
        <span className="eyebrow">Контакты</span>
        <h2 data-no-typography>Колесо М8 на Индустриальной улице в Мытищах</h2>
        <div className={styles.contactGrid}>
          <a href={business.phoneHref}>
            <SvgIcon name="phone" />
            <span>
              <small>Телефон</small>
              <strong>{business.phone}</strong>
            </span>
          </a>
          <a href={business.mapRouteHref} target="_blank" rel="noreferrer">
            <SvgIcon name="route" />
            <span>
              <small>Адрес</small>
              <strong className={styles.addressText}>
                <span>{business.city}</span>
                <span>{business.streetAddress}</span>
              </strong>
            </span>
          </a>
          <div>
            <SvgIcon name="clock" />
            <span>
              <small>Время работы</small>
              <strong>{business.workTimeNote}</strong>
            </span>
          </div>
        </div>
        <div className={styles.actions}>
          <a className="button" href={business.phoneHref}>
            Позвонить
          </a>
          <a className="buttonSecondary" href={business.mapRouteHref} target="_blank" rel="noreferrer">
            Построить маршрут
          </a>
          <a className="buttonGhost" href="#estimate">
            Записаться
          </a>
        </div>
        {showForm ? (
          <div className={styles.contactBody}>
            <div className={styles.callbackPanel}>
              <CallbackForm />
            </div>
            {map}
          </div>
        ) : (
          map
        )}
      </div>
    </section>
  );
}
