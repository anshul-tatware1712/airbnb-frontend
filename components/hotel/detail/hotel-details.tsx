import { HotelImage } from "@/components/hotel/hotel-image";
import type { HotelDetail } from "@/types/hotel";
import { BookingCard } from "./booking-card";
import { DetailAmenities } from "./detail-amenities";
import { DetailDescription } from "./detail-description";
import { DetailHeader } from "./detail-header";
import { DetailMap } from "./detail-map";
import { DetailReviews } from "./detail-reviews";

interface HotelDetailsProps {
  hotel: HotelDetail;
}

export function HotelDetails({ hotel }: HotelDetailsProps) {
  return (
    <div className="space-y-6">
      <DetailHeader hotel={hotel} />
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
        <HotelImage src={hotel.imageUrl} alt={hotel.name} sizes="(min-width: 1024px) 900px, 100vw" priority />
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <DetailDescription text={hotel.description} />
          <DetailAmenities amenities={hotel.amenities} />
          <DetailMap hotel={hotel} />
          <DetailReviews hotel={hotel} />
        </div>
        <BookingCard hotel={hotel} />
      </div>
    </div>
  );
}
