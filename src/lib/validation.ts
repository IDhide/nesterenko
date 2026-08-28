const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEGRAM_RE = /^@[A-Za-z0-9_]{4,31}$/;
const PHONE_CHARS_RE = /^[+\d][\d\s()\-]*$/;

/**
 * Контакт для связи: телефон (10–11 цифр, можно +7/8, скобки и дефисы),
 * e-mail или @telegram. Возвращает текст ошибки или null, если валидно.
 * Зеркалит проверку на бэкенде (backend/core/views.py).
 */
export function validateContact(value: string): string | null {
  const v = value.trim();
  if (!v) return "Укажите телефон, e-mail или Telegram";

  if (EMAIL_RE.test(v)) return null;
  if (TELEGRAM_RE.test(v)) return null;

  if (PHONE_CHARS_RE.test(v)) {
    const digits = v.replace(/\D/g, "");
    if (digits.length === 10 || digits.length === 11) return null;
    return `В номере ${digits.length} цифр — должно быть 10 или 11 (с кодом страны)`;
  }

  return "Введите корректный телефон (+7 999 123-45-67), e-mail или @telegram";
}
