"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { searchHotels } from "@/lib/api/hotels";
import type { HotelQuery } from "@/types/hotel";

export function useHotels(query: HotelQuery) {
  return useQuery({
    queryKey: ["hotels", query],
    queryFn: () => searchHotels(query),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}
