import styles from './ProblemSolution.module.scss';

const items = [
  ['Нужно срочно переобуться', 'Запишитесь на шиномонтаж и уточните цену заранее.'],
  ['Пробило колесо', 'Поможем с ремонтом, вулканизацией и балансировкой.'],
  ['Пора менять масло', 'Подберем масло в магазине и заменим на месте.'],
  ['Нужен ремонт', 'Диагностика, ходовая, тормоза, электрика, кузовные работы.'],
  ['Негде хранить резину', 'Уточните условия сезонного хранения шин.'],
];

export function ProblemSolution() {
  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <span className="eyebrow">Понятно до визита</span>
        <h2>Когда нужно быстро, понятно и без лишних поездок</h2>
      </div>
      <div className={styles.grid}>
        {items.map(([problem, solution]) => (
          <article className={styles.card} key={problem}>
            <span>{problem}</span>
            <p>{solution}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
