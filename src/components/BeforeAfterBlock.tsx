import { assetPath } from '../utils/paths';
import styles from './BeforeAfterBlock.module.scss';

export function BeforeAfterBlock() {
  return (
    <div className={styles.block}>
      <div className={styles.photo}>
        <img src={assetPath('/images/body-repair-placeholder.svg')} width="540" height="360" alt="Кузовной ремонт автомобиля в Мытищах" loading="lazy" />
        <span>Фото до</span>
      </div>
      <div className={styles.photo}>
        <img src={assetPath('/images/service-placeholder.svg')} width="540" height="360" alt="Покраска автомобиля Колесо М8" loading="lazy" />
        <span>Фото после</span>
      </div>
      <p>Фото работ можно добавить после согласования. Сейчас блок подготовлен под реальные примеры кузовного ремонта и покраски.</p>
    </div>
  );
}
