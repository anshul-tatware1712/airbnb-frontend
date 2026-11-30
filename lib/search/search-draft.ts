import { ROUTES } from "@/constants/routes";
import type { SearchDraft } from "@/types/search";

export const EMPTY_SEARCH_DRAFT: SearchDraft = { city: null, checkIn: null, checkOut: null, guests: 0 };

export function buildSearchHref(draft: SearchDraft): string {
  const params = new URLSearchParams();
  if (draft.city) params.set("city", draft.city);
  if (draft.checkIn && draft.checkOut) {
    params.set("checkIn", draft.checkIn);
    params.set("checkOut", draft.checkOut);
  }
  if (draft.guests > 0) params.set("guests", String(draft.guests));
  const query = params.toString();
  return query ? `${ROUTES.search}?${query}` : ROUTES.search;
}
