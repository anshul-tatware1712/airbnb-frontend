import { currencyForCountry } from "@/lib/format/currency";
import type { HotelCardData, RawHotel } from "@/types/hotel";

function toNumber(value: string | null): number | null {
  if (value === null) return null;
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
    currency: currencyForCountry(raw.country),
  };
}
