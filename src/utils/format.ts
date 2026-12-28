import type { Lang } from '../types';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFaDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

export function formatNumber(value: number, lang: Lang): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(value));
  return lang === 'fa' ? toFaDigits(formatted) : formatted;
}

export function formatCurrency(amount: number, lang: Lang): string {
  if (amount <= 0) {
    return lang === 'fa' ? 'توافقی' : 'Custom Quote';
  }
  return lang === 'fa'
    ? `${formatNumber(amount, 'fa')} تومان`
    : `${formatNumber(amount, 'en')} Toman`;
}

export function calcServiceLine(
  price: number,
  quantity: number,
  minQty?: number,
  bulkThreshold?: number,
  bulkDiscountPercent?: number
): { billableQty: number; rawTotal: number; discount: number; finalTotal: number } {
  if (quantity <= 0 || price <= 0) {
    return { billableQty: quantity, rawTotal: 0, discount: 0, finalTotal: 0 };
  }
  const billableQty = minQty && quantity < minQty ? minQty : quantity;
  const rawTotal = billableQty * price;
  const discount =
    bulkThreshold && bulkDiscountPercent && billableQty >= bulkThreshold
      ? Math.round((rawTotal * bulkDiscountPercent) / 100)
      : 0;
  return {
    billableQty,
    rawTotal,
    discount,
    finalTotal: rawTotal - discount,
  };
}
