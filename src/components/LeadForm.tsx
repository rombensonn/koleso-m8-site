import { FormEvent, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { estimateServices } from '../data/services';
import { contactMethods, formatPhone, isPhoneValid, submitJson } from '../utils/forms';
import { ConsentFields, type ConsentState } from './ConsentFields';
import styles from './Form.module.scss';

type LeadFormProps = {
  title?: string;
  endpoint?: string;
};

export default function LeadForm({ title = 'Записаться в сервис', endpoint = '/backend/lead.php' }: LeadFormProps) {
  const navigate = useNavigate();
  const startedAt = useRef(Date.now());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Шиномонтаж');
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState('Телефон');
  const [consents, setConsents] = useState<ConsentState>({
    personalDataConsent: false,
    privacyPolicyAccepted: false,
  });
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!isPhoneValid(phone)) {
      setError('Введите телефон в формате +7 (999) 123-45-67.');
      return;
    }

    if (!consents.personalDataConsent || !consents.privacyPolicyAccepted) {
      setError('Отметьте оба обязательных согласия.');
      return;
    }

    setLoading(true);
    try {
      await submitJson(endpoint, {
        name,
        phone,
        service,
        message,
        contactMethod,
        ...consents,
        honeypot,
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
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <h3>{title}</h3>
      <p>Администратор уточнит автомобиль, услугу и удобное время записи.</p>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} aria-hidden="true" />

      <label>
        Имя
        <input value={name} onChange={(event) => setName(event.target.value)} name="name" autoComplete="name" placeholder="Как к вам обращаться" />
      </label>

      <label>
        Телефон *
        <input
          value={phone}
          onChange={(event) => setPhone(formatPhone(event.target.value))}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+7 (___) ___-__-__"
          required
        />
      </label>

      <label>
        Услуга
        <select value={service} onChange={(event) => setService(event.target.value)} name="service">
          {estimateServices.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label>
        Комментарий
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} name="message" rows={3} placeholder="Например: нужно переобуть R17 сегодня вечером" />
      </label>

      <label>
        Способ связи
        <select value={contactMethod} onChange={(event) => setContactMethod(event.target.value)} name="contactMethod">
          {contactMethods.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <ConsentFields
        {...consents}
        onChange={(name, value) => setConsents((current) => ({ ...current, [name]: value }))}
      />

      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}

      <button className="button" type="submit" disabled={loading}>
        {loading ? 'Отправляем...' : 'Оставить заявку'}
      </button>
    </form>
  );
}
