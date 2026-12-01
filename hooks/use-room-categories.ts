"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchRoomCategories } from "@/lib/api/hotels";

export function useRoomCategories(hotelId: number) {
  return useQuery({
    queryKey: ["room-categories", hotelId],
    queryFn: () => fetchRoomCategories(hotelId),
    staleTime: 300_000,
  });
}
