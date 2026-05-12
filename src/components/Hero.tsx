import { SvgIcon } from '../assets/icons';
import { business } from '../data/business';
import { assetPath } from '../utils/paths';
import styles from './Hero.module.scss';

type HeroProps = {
  title?: string;
  subtitle?: string;
  compact?: boolean;
};

export function Hero({
  title = 'Автосервис и шиномонтаж в Мытищах',
  subtitle = 'Колесо М8 — шиномонтаж, замена масла, ремонт ходовой, электрика, кузовные работы и магазин автомасел в одном месте.',
  compact = false,
}: HeroProps) {
  return (
    <section className={`${styles.hero} ${compact ? styles.compact : ''}`}>
      <div className={styles.content}>
        <span className="eyebrow">Мытищи · Индустриальная ул., 1А</span>
        <h1>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>

        <div className={styles.facts} aria-label="Короткие факты о сервисе">
          <span>
            <SvgIcon name="star" /> Рейтинг {business.rating}
          </span>
          <span>{business.ratingCount} оценок</span>
          <span>
            <SvgIcon name="card" /> Оплата картой
          </span>
          <span>
            <SvgIcon name="calendar" /> Предварительная запись
          </span>
        </div>

        <div className={styles.actions}>
          <a className="button" href="#estimate">
            Записаться на сервис
          </a>
          <a className="buttonSecondary" href="#prices">
            Рассчитать стоимость
          </a>
          <a className={styles.phoneLink} href={business.phoneHref}>
            Позвонить {business.phone}
          </a>
        </div>
      </div>

      <div className={styles.visual} aria-label="Услуги Колесо М8">
        <img
          src={assetPath('/images/wheel-hero.svg')}
          width="580"
          height="520"
          alt="Шиномонтаж Колесо М8 в Мытищах"
        />
        <div className={`${styles.floatCard} ${styles.cardOne}`}>
          <strong>Шиномонтаж от 1000 ₽</strong>
          <span>Переобувка, балансировка, ремонт</span>
        </div>
        <div className={`${styles.floatCard} ${styles.cardTwo}`}>
          <strong>Замена масла</strong>
          <span>Бесплатно при покупке масла</span>
        </div>
        <div className={`${styles.floatCard} ${styles.cardThree}`}>
          <strong>Хранение шин</strong>
          <span>Уточните условия заранее</span>
        </div>
        <div className={`${styles.floatCard} ${styles.cardFour}`}>
          <strong>Кузовной ремонт</strong>
          <span>Оценка по фото или осмотр</span>
        </div>
      </div>
    </section>
  );
}
