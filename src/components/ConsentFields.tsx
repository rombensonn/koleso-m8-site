import { Link } from 'react-router-dom';
import styles from './Form.module.scss';

export type ConsentState = {
  personalDataConsent: boolean;
  privacyPolicyAccepted: boolean;
};

type ConsentFieldsProps = ConsentState & {
  onChange: (name: keyof ConsentState, value: boolean) => void;
};

export function ConsentFields({ personalDataConsent, privacyPolicyAccepted, onChange }: ConsentFieldsProps) {
  return (
    <fieldset className={styles.consents}>
      <legend>Согласия</legend>
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={personalDataConsent}
          onChange={(event) => onChange('personalDataConsent', event.target.checked)}
          required
        />
        <span>Даю согласие на обработку персональных данных для обработки моей заявки и обратной связи.</span>
      </label>
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={privacyPolicyAccepted}
          onChange={(event) => onChange('privacyPolicyAccepted', event.target.checked)}
          required
        />
        <span>
          Подтверждаю, что ознакомлен(а) с{' '}
          <Link to="/privacy" target="_blank" rel="noreferrer">
            Политикой обработки персональных данных
          </Link>
          .
        </span>
      </label>
    </fieldset>
  );
}
