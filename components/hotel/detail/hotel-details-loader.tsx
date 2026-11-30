"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useHotel } from "@/hooks/use-hotel";
import { DetailSkeleton } from "./detail-skeleton";
import { HotelDetails } from "./hotel-details";

interface HotelDetailsLoaderProps {
  id: number;
}

export function HotelDetailsLoader({ id }: HotelDetailsLoaderProps) {
  const { data, isPending, isError, refetch } = useHotel(id);

  if (isPending) return <DetailSkeleton />;

  if (isError) {
    return (
      <div className="space-y-3 py-16 text-center">
        <p className="text-muted-foreground">We could not load this stay.</p>
        <Button variant="outline" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-3 py-16 text-center">
        <p className="text-muted-foreground">This stay is no longer available.</p>
        <Button asChild variant="outline">
          <Link href={ROUTES.search}>Browse stays</Link>
        </Button>
      </div>
    );
  }

  return <HotelDetails hotel={data} />;
}
