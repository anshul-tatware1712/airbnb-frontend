import { format, parseISO } from "date-fns";
import type { SearchDraft } from "@/types/search";

const LABEL_DATE = "d MMM";

export function countryLabel(draft: SearchDraft): string {
  return draft.country ?? "Anywhere";
}

export function datesLabel(draft: SearchDraft): string {
  if (!draft.checkIn || !draft.checkOut) return "Any week";
  return `${format(parseISO(draft.checkIn), LABEL_DATE)} – ${format(parseISO(draft.checkOut), LABEL_DATE)}`;
}

export function guestsLabel(draft: SearchDraft): string {
  if (draft.guests === 0) return "Add guests";
  return draft.guests === 1 ? "1 guest" : `${draft.guests} guests`;
}
