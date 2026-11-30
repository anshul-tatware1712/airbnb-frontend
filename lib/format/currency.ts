import { COUNTRY_CURRENCY, DEFAULT_CURRENCY } from "@/constants/currencies";

interface PriceOptions {
  locale?: string;
  fractionDigits?: number;
}

export function currencyForCountry(countryCode: string): string {
  return COUNTRY_CURRENCY[countryCode.toUpperCase()] ?? DEFAULT_CURRENCY;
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
