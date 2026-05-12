import styles from './ServiceProcess.module.scss';

const steps = [
  'Оставляете заявку или звоните',
  'Администратор уточняет автомобиль и задачу',
  'Согласовываем время и ориентир по цене',
  'Выполняем работу',
  'Вы оплачиваете удобным способом',
];

export function ServiceProcess() {
  return (
    <div className={styles.steps}>
      {steps.map((step, index) => (
        <article className={styles.step} key={step}>
          <span>{index + 1}</span>
          <p>{step}</p>
        </article>
      ))}
    </div>
  );
}
