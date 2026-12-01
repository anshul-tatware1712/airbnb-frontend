"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchHotelReviews } from "@/lib/api/hotels";

export const REVIEWS_PAGE_SIZE = 6;

export function useHotelReviews(hotelId: number) {
  return useInfiniteQuery({
    queryKey: ["hotel-reviews", hotelId],
    queryFn: ({ pageParam }) => fetchHotelReviews(hotelId, REVIEWS_PAGE_SIZE, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) =>
      lastPage.length < REVIEWS_PAGE_SIZE ? undefined : pages.length * REVIEWS_PAGE_SIZE,
    staleTime: 300_000,
  });
}
