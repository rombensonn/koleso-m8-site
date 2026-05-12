import CallbackForm from '../components/CallbackForm';
import { MapBlock } from '../components/MapBlock';
import { Seo } from '../components/Seo';
import { business } from '../data/business';
import { seo } from '../data/seo';
import styles from '../styles/sections.module.scss';

export default function ContactsPage() {
  const page = seo.contacts;

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} />
      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Контакты</span>
          <h1>{page.h1}</h1>
          <p>Телефон, адрес, маршрут и форма обратной связи для записи на шиномонтаж, замену масла и ремонт.</p>
        </div>
        <div className={styles.gridTwo}>
          <div className={styles.panel}>
            <h2>Как связаться</h2>
            <ul className={styles.list}>
              <li>Телефон: {business.phone}</li>
              <li>Адрес: {business.address}</li>
              <li>Время работы: {business.workTimeNote}</li>
              <li>Мессенджеры: можно выбрать WhatsApp или Telegram как способ связи в форме</li>
              <li>Реквизиты можно добавить после согласования</li>
            </ul>
            <div className={styles.routeCta}>
              <a className="button" href={business.phoneHref}>
                Позвонить
              </a>
              <a className="buttonSecondary" href={business.mapRouteHref} target="_blank" rel="noreferrer">
                Построить маршрут
              </a>
            </div>
          </div>
          <CallbackForm />
        </div>
      </section>
      <MapBlock showForm={false} />
    </>
  );
}
