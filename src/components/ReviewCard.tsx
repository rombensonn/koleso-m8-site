import { SvgIcon } from '../assets/icons';
import type { ReviewSummary } from '../data/reviews';
import styles from './ReviewCard.module.scss';

type ReviewCardProps = {
  review: ReviewSummary;
};

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className={styles.card}>
      <SvgIcon name="star" />
      <h3>{review.title}</h3>
      <p>{review.text}</p>
    </article>
  );
}
