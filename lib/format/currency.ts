import { COUNTRY_CURRENCY, COUNTRY_NAME_CURRENCY, DEFAULT_CURRENCY } from "@/constants/currencies";

interface PriceOptions {
  locale?: string;
  fractionDigits?: number;
}

export function currencyForCountry(country: string): string {
  return COUNTRY_CURRENCY[country.toUpperCase()] ?? COUNTRY_NAME_CURRENCY[country] ?? DEFAULT_CURRENCY;
}

export function formatPrice(amount: number, currency: string, options: PriceOptions = {}): string {
  const { locale = "en", fractionDigits = 0 } = options;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
}
