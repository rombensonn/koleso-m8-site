import { SvgIcon } from '../assets/icons';
import { business } from '../data/business';
import styles from './TrustBar.module.scss';

const items = [
  { icon: 'star' as const, title: `Рейтинг ${business.rating}`, text: 'на Яндекс.Картах' },
  { icon: 'shield' as const, title: `${business.ratingCount} оценок`, text: 'и открытые отзывы' },
  { icon: 'tire' as const, title: 'Шиномонтаж', text: 'и автосервис' },
  { icon: 'shop' as const, title: 'Магазин масел', text: 'при сервисе' },
  { icon: 'card' as const, title: 'Оплата картой', text: 'и другие способы' },
  { icon: 'calendar' as const, title: 'Запись заранее', text: 'по телефону или заявке' },
];

export function TrustBar() {
  return (
    <section className={styles.trust} aria-label="Преимущества Колесо М8">
      {items.map((item) => (
        <div className={styles.item} key={item.title}>
          <SvgIcon name={item.icon} />
          <span>
            <strong>{item.title}</strong>
            <small>{item.text}</small>
          </span>
        </div>
      ))}
    </section>
  );
}
