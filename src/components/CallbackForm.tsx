import { FormEvent, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatPhone, isPhoneValid, submitJson } from '../utils/forms';
import { ConsentFields, type ConsentState } from './ConsentFields';
import styles from './Form.module.scss';

export default function CallbackForm() {
  const navigate = useNavigate();
  const startedAt = useRef(Date.now());
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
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
      setError('Введите корректный телефон.');
      return;
    }

    if (!consents.personalDataConsent || !consents.privacyPolicyAccepted) {
      setError('Отметьте оба обязательных согласия.');
      return;
    }

    setLoading(true);
    try {
      await submitJson('/backend/callback.php', {
        phone,
        preferredTime,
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
    <form className={`${styles.form} ${styles.inline}`} onSubmit={onSubmit} noValidate>
      <h3>Заказать обратный звонок</h3>
      <input className={styles.hp} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} aria-hidden="true" />
      <label>
        Телефон *
        <input value={phone} onChange={(event) => setPhone(formatPhone(event.target.value))} type="tel" inputMode="tel" placeholder="+7 (___) ___-__-__" required />
      </label>
      <label>
        Когда удобно
        <input value={preferredTime} onChange={(event) => setPreferredTime(event.target.value)} placeholder="Например: сегодня после 15:00" />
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
        {loading ? 'Отправляем...' : 'Перезвоните мне'}
      </button>
    </form>
  );
}
