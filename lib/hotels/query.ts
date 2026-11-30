import { STARS_TO_DB_RATING } from "@/constants/hotel-filters";
import type { HotelQuery } from "@/types/hotel";

export function toSearchParams(query: HotelQuery): Record<string, string | number> {
  const params: Record<string, string | number> = {};
  if (query.country) params.country = query.country;
  if (query.minStars) params.minRating = query.minStars * STARS_TO_DB_RATING;
  if (query.maxPrice) params.maxPrice = query.maxPrice;
  if (query.amenities?.length) params.amenities = query.amenities.join(",");
  if (query.sort) params.sort = query.sort;
  if (query.limit !== undefined) params.limit = query.limit;
  if (query.offset) params.offset = query.offset;
  return params;
}
