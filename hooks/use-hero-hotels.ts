"use client";

import { useQueries } from "@tanstack/react-query";
import { HERO_COUNTRIES, HERO_PER_COUNTRY } from "@/constants/hotel-filters";
import { searchHotels } from "@/lib/api/hotels";
import type { HotelCardData } from "@/types/hotel";

const SLOT_INDEXES = Array.from({ length: HERO_PER_COUNTRY }, (_, index) => index);

export function useHeroHotels() {
  return useQueries({
    queries: HERO_COUNTRIES.map((country) => ({
      queryKey: ["hero-hotels", country],
      queryFn: () => searchHotels({ country, limit: HERO_PER_COUNTRY }),
      staleTime: 300_000,
    })),
    combine: (results) => ({
      pending: results.every((result) => result.isPending),
      hotels: SLOT_INDEXES.flatMap((slot) => results.flatMap((result) => result.data?.[slot] ?? [])) as HotelCardData[],
    }),
  });
}
