"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchHotel } from "@/lib/api/hotels";

export function useHotel(id: number) {
  return useQuery({
    queryKey: ["hotel", id],
    queryFn: () => fetchHotel(id),
    staleTime: 300_000,
  });
}
