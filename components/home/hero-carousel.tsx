"use client";

import { CoverflowCarousel } from "@/components/coverflow/coverflow-carousel";
import type { CoverflowSlide } from "@/components/coverflow/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useHeroHotels } from "@/hooks/use-hero-hotels";
import { formatPrice } from "@/lib/format/currency";
import { formatRating } from "@/lib/format/rating";
import type { HotelCardData } from "@/types/hotel";

function toSlide(hotel: HotelCardData): CoverflowSlide[] {
  if (!hotel.imageUrl) return [];
  const price = hotel.price === null ? "On request" : formatPrice(hotel.price, hotel.currency);
  return [
    {
      id: String(hotel.id),
      src: hotel.imageUrl,
      alt: hotel.name,
      title: hotel.name,
      subtitle: `${hotel.city}, ${hotel.country}`,
      href: `/hotels/${hotel.id}`,
      meta: [
        { label: "Rating", value: formatRating(hotel.rating) },
        { label: "Per night", value: price },
      ],
    },
  ];
}

export function HeroCarousel() {
  const { hotels, pending } = useHeroHotels();
  const slides = hotels.flatMap(toSlide);

  if (slides.length === 0) {
    return <Skeleton className="mx-auto my-10 h-56 w-full max-w-3xl rounded-2xl" aria-busy={pending} />;
  }

  return <CoverflowCarousel slides={slides} showCaption showNavigation label="Featured stays" />;
}
