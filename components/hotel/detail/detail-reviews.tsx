"use client";

import { format, parseISO } from "date-fns";
import { StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHotelReviews } from "@/hooks/use-hotel-reviews";
import { formatRating } from "@/lib/format/rating";
import type { HotelDetail } from "@/types/hotel";

interface DetailReviewsProps {
  hotel: HotelDetail;
}

export function DetailReviews({ hotel }: DetailReviewsProps) {
  const { data, isPending, isError, hasNextPage, isFetchingNextPage, fetchNextPage } = useHotelReviews(hotel.id);
  const reviews = data?.pages.flat() ?? [];

  if (isPending) return null;
  if (isError || reviews.length === 0) {
    return (
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Reviews</h2>
        <p className="text-sm text-muted-foreground">
          {isError ? "We could not load reviews right now." : "No reviews yet."}
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <StarIcon className="size-4 fill-current" aria-hidden />
        {formatRating(hotel.rating)} · {hotel.reviewCount} {hotel.reviewCount === 1 ? "review" : "reviews"}
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2">
        {reviews.map((review) => (
          <li key={review.id} className="space-y-1">
            <p className="text-sm font-medium">{review.reviewerName}</p>
            <p className="text-xs text-muted-foreground">{format(parseISO(review.reviewedAt), "MMMM yyyy")}</p>
            <p className="line-clamp-5 text-sm leading-6 whitespace-pre-line text-muted-foreground">{review.comment}</p>
          </li>
        ))}
      </ul>
      {hasNextPage && (
        <Button variant="outline" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? "Loading..." : "Show more reviews"}
        </Button>
      )}
    </section>
  );
}
