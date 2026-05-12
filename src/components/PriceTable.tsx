import type { PriceItem } from '../data/prices';
import styles from './PriceTable.module.scss';

type PriceTableProps = {
  items: PriceItem[];
};

export function PriceTable({ items }: PriceTableProps) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption>Ориентировочные цены на услуги Колесо М8</caption>
        <thead>
          <tr>
            <th scope="col">Услуга</th>
            <th scope="col">Ориентир</th>
            <th scope="col">Комментарий</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.service}>
              <th scope="row">{item.service}</th>
              <td>{item.price}</td>
              <td>{item.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>
        Финальная стоимость зависит от автомобиля, радиуса колес, объема работ и расходников. Перед началом работ можно
        уточнить цену у администратора.
      </p>
    </div>
  );
}
