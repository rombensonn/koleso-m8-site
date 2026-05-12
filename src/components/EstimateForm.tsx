import { FormEvent, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { estimateServices } from '../data/services';
import { contactMethods, formatPhone, isPhoneValid, submitJson } from '../utils/forms';
import { ConsentFields } from './ConsentFields';
import styles from './Form.module.scss';

export default function EstimateForm() {
  const navigate = useNavigate();
  const startedAt = useRef(Date.now());
  const [form, setForm] = useState({
    name: '',
    phone: '',
    carBrand: '',
    carModel: '',
    wheelRadius: '',
    service: 'Шиномонтаж',
    comment: '',
    contactMethod: 'Телефон',
    personalDataConsent: false,
    privacyPolicyAccepted: false,
    honeypot: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(name: keyof typeof form, value: string | boolean) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!isPhoneValid(form.phone)) {
      setError('Введите телефон в формате +7 (999) 123-45-67.');
      return;
    }

    if (!form.personalDataConsent || !form.privacyPolicyAccepted) {
      setError('Отметьте оба обязательных согласия.');
      return;
    }

    setLoading(true);
    try {
      await submitJson('/backend/estimate.php', {
        ...form,
        startedAt: startedAt.current,
      });
      navigate('/thanks');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Не удалось отправить заявку.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} id="estimate" onSubmit={onSubmit} noValidate>
      <span className="eyebrow">Расчет стоимости</span>
      <h2>Уточните стоимость под ваш автомобиль</h2>
      <p>Оставьте детали — администратор уточнит услугу, автомобиль, удобное время и ориентир по цене.</p>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={(event) => update('honeypot', event.target.value)} aria-hidden="true" />

      <div className={styles.grid}>
        <label>
          Имя
          <input value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" placeholder="Как к вам обращаться" />
        </label>
        <label>
          Телефон *
          <input
            value={form.phone}
            onChange={(event) => update('phone', formatPhone(event.target.value))}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            required
          />
        </label>
        <label>
          Марка авто
          <input value={form.carBrand} onChange={(event) => update('carBrand', event.target.value)} placeholder="Например: Toyota" />
        </label>
        <label>
          Модель
          <input value={form.carModel} onChange={(event) => update('carModel', event.target.value)} placeholder="Например: Camry" />
        </label>
        <label>
          Радиус колес
          <input value={form.wheelRadius} onChange={(event) => update('wheelRadius', event.target.value)} placeholder="R16, R17, R18" />
        </label>
        <label>
          Услуга
          <select value={form.service} onChange={(event) => update('service', event.target.value)}>
            {estimateServices.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Комментарий
        <textarea value={form.comment} onChange={(event) => update('comment', event.target.value)} rows={4} placeholder="Опишите задачу: переобувка, прокол, масло, ходовая, кузовной ремонт..." />
      </label>

      <label>
        Предпочтительный способ связи
        <select value={form.contactMethod} onChange={(event) => update('contactMethod', event.target.value)}>
          {contactMethods.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <ConsentFields
        personalDataConsent={form.personalDataConsent}
        privacyPolicyAccepted={form.privacyPolicyAccepted}
        onChange={update}
      />

      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}

      <button className="button" type="submit" disabled={loading}>
        {loading ? 'Отправляем...' : 'Получить расчет'}
      </button>
    </form>
  );
}
