import { currencyForCountry } from "@/lib/format/currency";
import type { HotelCardData, RawHotel } from "@/types/hotel";

export function toNumber(value: string | null | undefined): number | null {
  if (value === null || value === undefined) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function toHotelCard(raw: RawHotel): HotelCardData {
  return {
    id: raw.id,
    name: raw.name,
    city: raw.city,
    country: raw.country,
    imageUrl: raw.imageUrl,
    price: toNumber(raw.price),
    rating: toNumber(raw.rating),
    reviewCount: raw.reviewCount ?? 0,
    currency: currencyForCountry(raw.country),
  };
}
