import { Currency } from '../types';

export const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.78 },
  JPY: { symbol: '¥', rate: 155 }
};

export function formatPrice(amountInUSD: number, currency: Currency): string {
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = amountInUSD * rate;
  
  if (currency === 'JPY') {
    return `${symbol}${Math.round(converted).toLocaleString()}`;
  }
  return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}
