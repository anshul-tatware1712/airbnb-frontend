import { differenceInCalendarDays, format, parseISO } from "date-fns";

const ISO_DATE = "yyyy-MM-dd";

export function nightsBetween(checkIn: string, checkOut: string): number {
  return differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn));
}

export function toIsoDate(date: Date): string {
  return format(date, ISO_DATE);
}
