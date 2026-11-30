import type { HotelFilters, HotelSort } from "@/types/hotel";

export const DEFAULT_FILTERS: HotelFilters = { minStars: 0, amenities: [], maxPrice: null, sort: "rating" };

export const RATING_OPTIONS = [
  { value: 0, label: "Any rating" },
  { value: 4, label: "4.0 and up" },
  { value: 4.5, label: "4.5 and up" },
  { value: 4.8, label: "4.8 and up" },
] as const;

export const SORT_OPTIONS: ReadonlyArray<{ value: HotelSort; label: string }> = [
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const FILTER_AMENITIES = [
  "Wifi",
  "Kitchen",
  "Air conditioning",
  "Pool",
  "Free parking on premises",
  "Washer",
  "TV",
  "Elevator",
] as const;

export const STARS_TO_DB_RATING = 2;
export const HOME_ROW_SIZE = 12;
export const SEARCH_PAGE_SIZE = 12;
export const HERO_COUNTRIES = ["Portugal", "Brazil", "Spain", "Turkey", "Australia"] as const;
export const HERO_PER_COUNTRY = 2;
