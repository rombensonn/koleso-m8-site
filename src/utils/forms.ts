export type ApiResponse = {
  success: boolean;
  message: string;
};

export const contactMethods = ['Телефон', 'WhatsApp', 'Telegram'] as const;
export type ContactMethod = (typeof contactMethods)[number];

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').replace(/^8/, '7').slice(0, 11);

  if (!digits) {
    return '';
  }

  const normalized = digits.startsWith('7') ? digits : `7${digits}`;
  const parts = [
    normalized.slice(1, 4),
    normalized.slice(4, 7),
    normalized.slice(7, 9),
    normalized.slice(9, 11),
  ];

  let result = '+7';
  if (parts[0]) result += ` (${parts[0]}`;
  if (parts[0]?.length === 3) result += ')';
  if (parts[1]) result += ` ${parts[1]}`;
  if (parts[2]) result += `-${parts[2]}`;
  if (parts[3]) result += `-${parts[3]}`;

  return result;
}

export function isPhoneValid(value: string) {
  const digits = value.replace(/\D/g, '');
  return /^7\d{10}$/.test(digits) || /^8\d{10}$/.test(digits);
}

export async function submitJson(endpoint: string, payload: Record<string, unknown>): Promise<ApiResponse> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as ApiResponse;

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Не удалось отправить заявку. Попробуйте позвонить в сервис.');
  }

  return data;
}
