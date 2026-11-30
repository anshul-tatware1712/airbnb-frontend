import type { HotelFilters, HotelSort } from "@/types/hotel";

export const DEFAULT_FILTERS: HotelFilters = { amenities: [], maxPrice: null, sort: "rating" };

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

export const HOME_ROW_SIZE = 6;
export const SEARCH_PAGE_SIZE = 12;
export const HERO_COUNTRIES = ["Portugal", "Brazil", "Spain", "Turkey", "Australia"] as const;
export const HERO_PER_COUNTRY = 2;
