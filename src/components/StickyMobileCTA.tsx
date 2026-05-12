import { SvgIcon } from '../assets/icons';
import { business } from '../data/business';
import styles from './StickyMobileCTA.module.scss';

export function StickyMobileCTA() {
  return (
    <div className={styles.bar} aria-label="Быстрые действия">
      <a href={business.phoneHref}>
        <SvgIcon name="phone" />
        Позвонить
      </a>
      <a href="#estimate">
        <SvgIcon name="calendar" />
        Записаться
      </a>
      <a href={business.mapRouteHref} target="_blank" rel="noreferrer">
        <SvgIcon name="route" />
        Маршрут
      </a>
    </div>
  );
}
