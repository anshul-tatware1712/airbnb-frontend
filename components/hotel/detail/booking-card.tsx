"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSessionUser } from "@/hooks/use-session-user";
import { formatPrice } from "@/lib/format/currency";
import { loginHref } from "@/lib/auth/safe-redirect";
import { quoteStay } from "@/lib/hotels/stay";
import type { HotelDetail } from "@/types/hotel";
import type { StayDates } from "@/types/search";
import { BookingDates } from "./booking-dates";
import { BookingGuests } from "./booking-guests";

interface BookingCardProps {
  hotel: HotelDetail;
}

const NO_DATES: StayDates = { checkIn: null, checkOut: null };

export function BookingCard({ hotel }: BookingCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useSessionUser();
  const [dates, setDates] = useState(NO_DATES);
  const [guests, setGuests] = useState(1);
  const quote = quoteStay(hotel.price, dates.checkIn, dates.checkOut);

  const reserve = () => {
    if (!user) return router.push(loginHref(pathname));
    if (!quote) return toast.info("Choose your check-in and checkout dates first.");
    toast.info("Online booking is coming in the next update.");
  };

  return (
    <aside className="space-y-4 rounded-2xl border p-5 shadow-sm lg:sticky lg:top-4">
      {hotel.price !== null && (
        <p>
          <span className="text-2xl font-semibold">{formatPrice(hotel.price, hotel.currency)}</span>{" "}
          <span className="text-muted-foreground">per night</span>
        </p>
      )}
      <BookingDates value={dates} onChange={setDates} />
      <BookingGuests value={guests} onChange={setGuests} />
      <Button size="lg" className="h-12 w-full text-base" onClick={reserve}>
        Reserve
      </Button>
      <p className="text-center text-sm text-muted-foreground">You won&apos;t be charged yet</p>
      {quote && hotel.price !== null && (
        <dl className="space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between">
            <dt>
              {formatPrice(hotel.price, hotel.currency)} x {quote.nights} {quote.nights === 1 ? "night" : "nights"}
            </dt>
            <dd>{formatPrice(quote.total, hotel.currency)}</dd>
          </div>
          <div className="flex justify-between border-t pt-2 font-semibold">
            <dt>Total</dt>
            <dd>{formatPrice(quote.total, hotel.currency)}</dd>
          </div>
        </dl>
      )}
    </aside>
  );
}
