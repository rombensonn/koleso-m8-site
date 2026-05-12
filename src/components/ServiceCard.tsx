import { Link } from 'react-router-dom';
import { SvgIcon } from '../assets/icons';
import type { ServiceItem } from '../data/services';
import styles from './ServiceCard.module.scss';

type ServiceCardProps = {
  service: ServiceItem;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        <SvgIcon name={service.icon} />
      </div>
      <div className={styles.content}>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <ul>
          {service.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
      <Link className={styles.link} to={service.path}>
        {service.cta}
        <SvgIcon name="arrow" />
      </Link>
    </article>
  );
}
