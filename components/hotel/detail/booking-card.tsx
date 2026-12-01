"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRoomCategories } from "@/hooks/use-room-categories";
import { useSessionUser } from "@/hooks/use-session-user";
import { loginHref } from "@/lib/auth/safe-redirect";
import { formatPrice } from "@/lib/format/currency";
import { quoteStay } from "@/lib/hotels/stay";
import type { HotelDetail } from "@/types/hotel";
import type { StayDates } from "@/types/search";
import { BookingBreakdown } from "./booking-breakdown";
import { BookingDates } from "./booking-dates";
import { BookingGuests } from "./booking-guests";
import { RoomTypeSelector } from "./room-type-selector";

interface BookingCardProps {
  hotel: HotelDetail;
}

const NO_DATES: StayDates = { checkIn: null, checkOut: null };

export function BookingCard({ hotel }: BookingCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useSessionUser();
  const { data: categories = [] } = useRoomCategories(hotel.id);
  const [dates, setDates] = useState(NO_DATES);
  const [guests, setGuests] = useState(1);
  const [chosenId, setChosenId] = useState<number | null>(null);
  const selected = categories.find((category) => category.id === chosenId) ?? categories[0] ?? null;
  const nightlyPrice = selected?.price ?? hotel.price;
  const quote = quoteStay(
    nightlyPrice === null ? null : { nightlyPrice, guests, ...hotel },
    dates.checkIn,
    dates.checkOut,
  );

  const reserve = () => {
    if (!user) return router.push(loginHref(pathname));
    if (!quote) return toast.info("Choose your check-in and checkout dates first.");
    toast.info("Online booking is coming in the next update.");
  };

  return (
    <aside className="space-y-4 rounded-2xl border p-5 shadow-sm lg:sticky lg:top-4">
      {nightlyPrice !== null && (
        <p>
          <span className="text-2xl font-semibold">{formatPrice(nightlyPrice, hotel.currency)}</span>{" "}
          <span className="text-muted-foreground">per night</span>
        </p>
      )}
      <RoomTypeSelector
        categories={categories}
        selectedId={selected?.id ?? null}
        currency={hotel.currency}
        onSelect={setChosenId}
      />
      <BookingDates value={dates} onChange={setDates} />
      <BookingGuests value={guests} max={hotel.maxGuests} onChange={setGuests} />
      {hotel.extraPersonFee > 0 && (
        <p className="text-xs text-muted-foreground">
          Includes {hotel.guestsIncluded} {hotel.guestsIncluded === 1 ? "guest" : "guests"}. Each additional guest is{" "}
          {formatPrice(hotel.extraPersonFee, hotel.currency)} per night.
        </p>
      )}
      <Button size="lg" className="h-12 w-full text-base" onClick={reserve}>
        Reserve
      </Button>
      <p className="text-center text-sm text-muted-foreground">You won&apos;t be charged yet</p>
      {quote && nightlyPrice !== null && (
        <BookingBreakdown
          quote={quote}
          nightlyPrice={nightlyPrice}
          extraPersonFee={hotel.extraPersonFee}
          currency={hotel.currency}
        />
      )}
    </aside>
  );
}
