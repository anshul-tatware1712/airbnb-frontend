import { DEFAULT_FILTERS } from "@/constants/hotel-filters";
import { ROUTES } from "@/constants/routes";
import type { HotelFilters, HotelSort } from "@/types/hotel";

interface ParamReader {
  get: (name: string) => string | null;
}

const SORTS: HotelSort[] = ["rating", "price-asc", "price-desc"];

export function searchUrl(country: string | null, filters: HotelFilters, page = 1): string {
  const params = filtersToParams(filters);
  if (country) params.set("country", country);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${ROUTES.search}?${query}` : ROUTES.search;
}

function positiveNumber(value: string | null): number | null {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function parseFilters(params: ParamReader): HotelFilters {
  const sort = params.get("sort") as HotelSort;
  return {
    minStars: positiveNumber(params.get("stars")) ?? DEFAULT_FILTERS.minStars,
    maxPrice: positiveNumber(params.get("maxPrice")),
    amenities: params.get("amenities")?.split(",").filter(Boolean) ?? [],
    sort: SORTS.includes(sort) ? sort : DEFAULT_FILTERS.sort,
  };
}

export function filtersToParams(filters: HotelFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.minStars) params.set("stars", String(filters.minStars));
  if (filters.maxPrice) params.set("maxPrice", String(filters.maxPrice));
  if (filters.amenities.length) params.set("amenities", filters.amenities.join(","));
  if (filters.sort !== DEFAULT_FILTERS.sort) params.set("sort", filters.sort);
  return params;
}
