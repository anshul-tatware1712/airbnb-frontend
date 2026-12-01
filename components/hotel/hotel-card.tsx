import { StarIcon } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/format/currency";
import { formatRating } from "@/lib/format/rating";
import type { HotelCardData } from "@/types/hotel";
import { HotelImage } from "./hotel-image";

const FAVOURITE_RATING = 9.8;
const FAVOURITE_MIN_REVIEWS = 20;
const CARD_SIZES = "(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 80vw";

interface HotelCardProps {
  hotel: HotelCardData;
}

export function HotelCard({ hotel }: HotelCardProps) {
  const isFavourite = (hotel.rating ?? 0) >= FAVOURITE_RATING && hotel.reviewCount >= FAVOURITE_MIN_REVIEWS;

  return (
    <Link
      href={`/hotels/${hotel.id}`}
      className="group block space-y-2 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
        <HotelImage
          src={hotel.imageUrl}
          alt={hotel.name}
          sizes={CARD_SIZES}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        {isFavourite && (
          <span className="absolute top-2 left-2 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium shadow-sm">
            Guest favourite
          </span>
        )}
      </div>
      <div className="space-y-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-medium">{hotel.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm">
            <StarIcon className="size-3.5 fill-current" aria-hidden />
            {formatRating(hotel.rating)}
          </span>
        </div>
        <p className="truncate text-sm text-muted-foreground">
          {hotel.city}, {hotel.country}
        </p>
        {hotel.price !== null && (
          <p className="text-sm">
            <span className="font-semibold">{formatPrice(hotel.price, hotel.currency)}</span>{" "}
            <span className="text-muted-foreground">per night</span>
          </p>
        )}
      </div>
    </Link>
  );
}
