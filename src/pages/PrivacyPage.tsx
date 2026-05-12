import { Seo } from '../components/Seo';
import { business } from '../data/business';
import { seo } from '../data/seo';
import styles from '../styles/sections.module.scss';

export default function PrivacyPage() {
  const page = seo.privacy;

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} noindex />
      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Документы</span>
          <h1>{page.h1}</h1>
          <p>Политика обработки персональных данных при отправке заявок через сайт Колесо М8.</p>
        </div>
        <div className={styles.panel}>
          <h2>1. Общие положения</h2>
          <p className={styles.placeholderText}>
            Настоящая политика описывает порядок обработки персональных данных пользователей сайта автосервиса Колесо М8.
            Отправляя форму, пользователь соглашается на обработку данных для связи по заявке.
          </p>
          <h2>2. Какие данные обрабатываются</h2>
          <p className={styles.placeholderText}>
            Сайт может обрабатывать имя, телефон, марку и модель автомобиля, выбранную услугу, комментарий, предпочтительный
            способ связи, технические данные отправки формы и IP-адрес для защиты от спама.
          </p>
          <h2>3. Цели обработки</h2>
          <p className={styles.placeholderText}>
            Данные используются для обработки заявки, обратного звонка, расчета стоимости, согласования времени визита и
            уточнения информации по услуге.
          </p>
          <h2>4. Передача данных</h2>
          <p className={styles.placeholderText}>
            Данные не передаются третьим лицам, кроме случаев, необходимых для технической отправки уведомлений на email или
            в Telegram, а также случаев, предусмотренных законодательством.
          </p>
          <h2>5. Срок хранения</h2>
          <p className={styles.placeholderText}>
            Заявки могут храниться в backend-хранилище сайта для обработки обращения и внутреннего учета. Пользователь может
            запросить удаление своих данных по телефону {business.phone}.
          </p>
          <h2>6. Контакты</h2>
          <p className={styles.placeholderText}>
            По вопросам обработки персональных данных обращайтесь: {business.phone}, адрес: {business.address}.
          </p>
        </div>
      </section>
    </>
  );
}
