import { useState } from 'react';
import type { FAQItem } from '../data/faq';
import styles from './FAQ.module.scss';

type FAQProps = {
  items: FAQItem[];
};

export function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.faq}>
      {items.map((item, index) => (
        <article className={`${styles.item} ${openIndex === index ? styles.open : ''}`} key={item.question}>
          <button
            type="button"
            className={styles.question}
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
            onClick={() => setOpenIndex((current) => (current === index ? -1 : index))}
          >
            <span>{item.question}</span>
            <span className={styles.icon} aria-hidden="true">
              {openIndex === index ? '−' : '+'}
            </span>
          </button>
          <div className={styles.answer} id={`faq-answer-${index}`}>
            <div className={styles.answerInner}>
              <p>{item.answer}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
