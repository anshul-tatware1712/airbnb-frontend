import { nightsBetween } from "@/lib/format/dates";

export interface StayQuote {
  nights: number;
  total: number;
}

export function quoteStay(
  nightlyPrice: number | null,
  checkIn: string | null,
  checkOut: string | null,
): StayQuote | null {
  if (nightlyPrice === null || !checkIn || !checkOut) return null;
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return null;
  return { nights, total: nights * nightlyPrice };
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
