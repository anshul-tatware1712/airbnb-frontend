import { StarIcon } from "lucide-react";
import { formatRating } from "@/lib/format/rating";
import type { HotelDetail } from "@/types/hotel";

interface DetailHeaderProps {
  hotel: HotelDetail;
}

export function DetailHeader({ hotel }: DetailHeaderProps) {
  return (
    <header className="space-y-1">
      <h1 className="text-2xl font-semibold tracking-tight">{hotel.name}</h1>
      <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
        <span className="flex items-center gap-1 text-foreground">
          <StarIcon className="size-4 fill-current" aria-hidden />
          {formatRating(hotel.rating)}
          {hotel.reviewCount > 0 && (
            <span className="text-muted-foreground">
              ({hotel.reviewCount} {hotel.reviewCount === 1 ? "review" : "reviews"})
            </span>
          )}
        </span>
        <span>
          {hotel.city}, {hotel.country}
        </span>
      </p>
    </header>
  );
}
