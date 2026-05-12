import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.scss';

export type BreadcrumbItem = {
  name: string;
  path: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Навигационная цепочка">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.path} className={styles.item}>
            {isLast ? <span aria-current="page">{item.name}</span> : <Link to={item.path}>{item.name}</Link>}
          </span>
        );
      })}
    </nav>
  );
}
