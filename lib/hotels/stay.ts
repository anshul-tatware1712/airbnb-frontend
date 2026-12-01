import { nightsBetween } from "@/lib/format/dates";

export interface StayPricing {
  nightlyPrice: number;
  guests: number;
  guestsIncluded: number;
  extraPersonFee: number;
  cleaningFee: number;
}

export interface StayQuote {
  nights: number;
  roomTotal: number;
  extraGuests: number;
  extraGuestsTotal: number;
  cleaningFee: number;
  total: number;
}

export function quoteStay(
  pricing: StayPricing | null,
  checkIn: string | null,
  checkOut: string | null,
): StayQuote | null {
  if (!pricing || !checkIn || !checkOut) return null;
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return null;
  const extraGuests = Math.max(0, pricing.guests - pricing.guestsIncluded);
  const roomTotal = nights * pricing.nightlyPrice;
  const extraGuestsTotal = extraGuests * pricing.extraPersonFee * nights;
  return {
    nights,
    roomTotal,
    extraGuests,
    extraGuestsTotal,
    cleaningFee: pricing.cleaningFee,
    total: roomTotal + extraGuestsTotal + pricing.cleaningFee,
  };
}

const BBOX_PRECISION = 5;

export function osmEmbedUrl(latitude: number, longitude: number): string {
  const delta = 0.01;
  const edge = (value: number) => Number(value.toFixed(BBOX_PRECISION));
  const bbox = [edge(longitude - delta), edge(latitude - delta), edge(longitude + delta), edge(latitude + delta)].join(
    ",",
  );
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;
}
