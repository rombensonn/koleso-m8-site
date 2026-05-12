import { FAQ } from '../components/FAQ';
import { Hero } from '../components/Hero';
import EstimateForm from '../components/EstimateForm';
import LeadForm from '../components/LeadForm';
import { MapBlock } from '../components/MapBlock';
import { PriceTable } from '../components/PriceTable';
import { ProblemSolution } from '../components/ProblemSolution';
import { ReviewCard } from '../components/ReviewCard';
import { Seo } from '../components/Seo';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceProcess } from '../components/ServiceProcess';
import { TrustBar } from '../components/TrustBar';
import { business } from '../data/business';
import { faq } from '../data/faq';
import { prices } from '../data/prices';
import { reviewSummaries } from '../data/reviews';
import { services } from '../data/services';
import { baseAutoRepairSchema, createFaqSchema, seo } from '../data/seo';
import styles from '../styles/sections.module.scss';
import { assetPath } from '../utils/paths';

export default function HomePage() {
  const page = seo.home;

  return (
    <>
      <Seo title={page.title} description={page.description} canonical={page.path} structuredData={[baseAutoRepairSchema, createFaqSchema(faq)]} />
      <Hero />
      <TrustBar />
      <ProblemSolution />

      <section className={styles.section} id="services">
        <div className={styles.headRow}>
          <div className={styles.head}>
            <span className="eyebrow">Услуги</span>
            <h2>Услуги Колесо М8</h2>
            <p>Шиномонтаж, сервис и магазин масел в одном месте на Индустриальной улице в Мытищах.</p>
          </div>
          <a className="buttonSecondary" href="#estimate">
            Уточнить цену по моему авто
          </a>
        </div>
        <div className={styles.grid}>
          {services.map((service) => (
            <ServiceCard service={service} key={service.title} />
          ))}
        </div>
      </section>

      <section className={styles.dark}>
        <div className={styles.darkInner}>
          <div>
            <span className="eyebrow">Сезонный шиномонтаж</span>
            <h2>Шиномонтаж без лишней суеты в сезон</h2>
            <p>
              Запишитесь заранее, чтобы не ждать в очереди. Выполним переобувку, балансировку, ремонт проколов,
              вулканизацию, прокатку дисков и при необходимости подскажем по хранению шин.
            </p>
            <div className={styles.routeCta}>
              <a className="button" href="#estimate">
                Записаться на шиномонтаж
              </a>
            </div>
          </div>
          <div className={styles.darkCard}>
            <strong>Переобуть все колеса: 1000–5600 ₽</strong>
            <p>Стоимость зависит от радиуса, типа автомобиля и дополнительных работ.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.oilSection}`}>
        <div className={styles.oilSpotlight}>
          <div className={styles.oilContent}>
            <span className="eyebrow">Масло + сервис</span>
            <h2>Магазин автомасел и замена масла на месте</h2>
            <p>
              Можно купить масло в магазине при сервисе и сразу заменить его. По отзывам клиенты отмечают выбор масел,
              выгодные цены и удобство замены без отдельной поездки в другой сервис.
            </p>
            <div className={styles.oilFacts}>
              <span>Подбор масла</span>
              <span>Фильтры и расходники</span>
              <span>Замена на месте</span>
            </div>
            <div className={styles.routeCta}>
              <a className="button" href="#estimate">
                Записаться на замену масла
              </a>
            </div>
          </div>
          <div className={styles.oilVisual}>
            <img src={assetPath('/images/oil-placeholder.svg')} width="560" height="390" alt="Замена масла в автосервисе Колесо М8" loading="lazy" />
            <div className={styles.oilBadge}>
              <strong>Бесплатная замена</strong>
              <span>при покупке масла в магазине, условия уточняйте по телефону</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="prices">
        <div className={styles.head}>
          <span className="eyebrow">Цены</span>
          <h2>Ориентиры по услугам</h2>
          <p>Стоимость согласуем до начала работ. Точный расчет зависит от автомобиля, задачи и расходников.</p>
        </div>
        <PriceTable items={prices} />
      </section>

      <section className={styles.section} id="process">
        <div className={styles.head}>
          <span className="eyebrow">Порядок работ</span>
          <h2>Как проходит запись и обслуживание</h2>
        </div>
        <ServiceProcess />
      </section>

      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Марки авто</span>
          <h2>Работаем с популярными марками авто</h2>
          <p>Обслуживаем легковые, импортные, отечественные и коммерческие автомобили.</p>
        </div>
        <div className={styles.brandGrid}>
          {business.brands.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.head}>
          <span className="eyebrow">Доверие</span>
          <h2>Понятный сервис без лишней неопределенности</h2>
        </div>
        <div className={styles.trustCards}>
          {[
            ['Цена до начала работ', 'Перед визитом можно уточнить ориентир по стоимости. Итог зависит от автомобиля и объема работ.'],
            ['Запись без лишних звонков', 'Оставьте заявку на сайте — администратор свяжется и уточнит удобное время.'],
            ['Масло и сервис в одном месте', 'Можно купить масло в магазине при сервисе и сразу заменить его.'],
            ['Шиномонтаж в сезон', 'Переобувка, балансировка, ремонт проколов, хранение шин и прокатка дисков.'],
            ['Разные способы оплаты', 'Доступна оплата картой и другие способы оплаты.'],
          ].map(([title, text]) => (
            <article className={styles.trustCard} key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.dark} ${styles.reviewsSection}`} id="reviews">
        <div className={styles.darkInner}>
          <div>
            <span className="eyebrow">Отзывы</span>
            <h2>Что отмечают клиенты</h2>
            <p>
              На основе открытых отзывов на Яндекс.Картах. Рейтинг — {business.rating}, {business.ratingCount} оценок.
            </p>
          </div>
          <div className={styles.darkCard}>
            <strong>{business.reviewCount} отзывов</strong>
            <p>Выжимки сформулированы без копирования отзывов целиком.</p>
          </div>
        </div>
        <div className={`${styles.reviews} container`}>
          {reviewSummaries.map((review) => (
            <ReviewCard review={review} key={review.title} />
          ))}
        </div>
        <div className={`${styles.reviewsNote} container`} aria-label="Информация об отзывах на Яндекс.Картах">
          <span className={styles.reviewsSource}>Яндекс.Карты</span>
          <strong>Рейтинг {business.rating}</strong>
          <span>{business.ratingCount} оценок</span>
          <span>{business.reviewCount} отзывов</span>
          <span>Выжимки без копирования отзывов целиком</span>
        </div>
      </section>

      <section className={styles.estimate}>
        <EstimateForm />
      </section>

      <section className={`${styles.section} ${styles.centeredNarrow}`}>
        <div className={styles.head}>
          <span className="eyebrow">FAQ</span>
          <h2>Ответы на частые вопросы</h2>
        </div>
        <FAQ items={faq} />
      </section>

      <section className={`${styles.section} ${styles.quickLead}`}>
        <div className={styles.quickLeadGrid}>
          <div className={styles.panel}>
            <span className="eyebrow">Быстрая запись</span>
            <h2>Нужно просто записаться без длинной формы?</h2>
            <p className={styles.placeholderText}>
              Оставьте телефон и выберите услугу. Администратор уточнит автомобиль, задачу и удобное время.
            </p>
            <ul className={styles.list}>
              <li>Шиномонтаж, замена масла, диагностика и ремонт</li>
              <li>Можно выбрать телефон, WhatsApp или Telegram</li>
              <li>Стоимость можно уточнить до визита</li>
            </ul>
            <div className={styles.quickLeadBoard} aria-label="Как быстро проходит запись">
              <span className={styles.quickLeadTrack} aria-hidden="true" />
              <div>
                <span>01</span>
                <strong>Заявка</strong>
                <small>Телефон и услуга</small>
              </div>
              <div>
                <span>02</span>
                <strong>Уточнение</strong>
                <small>Авто, задача, время</small>
              </div>
              <div>
                <span>03</span>
                <strong>Запись</strong>
                <small>Приезжаете в сервис</small>
              </div>
            </div>
          </div>
          <LeadForm title="Быстрая заявка" />
        </div>
      </section>

      <MapBlock />

      <section className={styles.finalCta}>
        <div>
          <h2>Запишитесь в Колесо М8 и уточните стоимость заранее</h2>
          <p>Оставьте заявку — администратор уточнит автомобиль, услугу, удобное время и ориентир по стоимости.</p>
          <div className={styles.finalFacts}>
            <span>Шиномонтаж 1000–5600 ₽</span>
            <span>Рейтинг 4,3</span>
            <span>49 оценок</span>
            <span>Мытищи, Индустриальная 1А</span>
          </div>
          <div className={styles.ctaActions}>
            <a className="button" href="#estimate">
              Оставить заявку
            </a>
            <a className="buttonSecondary" href={business.phoneHref}>
              Позвонить сейчас
            </a>
          </div>
        </div>
        <div className={styles.finalRouteCard}>
          <span>Быстро перед визитом</span>
          <strong>Администратор уточнит задачу и время записи</strong>
          <p>Можно сразу обсудить автомобиль, услугу, ориентир по цене и способ связи.</p>
          <ul>
            <li>Шиномонтаж, масло, ремонт и кузовные работы</li>
            <li>Оплата картой и другие способы</li>
            <li>{business.address}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
