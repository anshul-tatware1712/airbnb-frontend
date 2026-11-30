"use client";

import { Button } from "@/components/ui/button";
import { useHotels } from "@/hooks/use-hotels";
import type { HotelQuery } from "@/types/hotel";
import { HotelCard } from "./hotel-card";
import { HotelCardSkeleton } from "./hotel-card-skeleton";

const SKELETON_COUNT = 5;
const ROW_ITEM = "w-64 shrink-0 snap-start sm:w-72";

interface HotelRowProps {
  query: HotelQuery;
}

export function HotelRow({ query }: HotelRowProps) {
  const { data, isPending, isError, refetch } = useHotels(query);

  if (isError) {
    return (
      <div className="flex items-center gap-3 py-6 text-sm text-muted-foreground">
        We could not load these stays.
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  if (!isPending && data?.length === 0) {
    return <p className="py-6 text-sm text-muted-foreground">No stays match these filters. Try loosening them.</p>;
  }

  return (
    <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
      {isPending
        ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <div key={index} className={ROW_ITEM}>
              <HotelCardSkeleton />
            </div>
          ))
        : data?.map((hotel) => (
            <div key={hotel.id} className={ROW_ITEM}>
              <HotelCard hotel={hotel} />
            </div>
          ))}
    </div>
  );
}
