"use client";

import Link from "next/link";
import { HotelRow } from "@/components/hotel/hotel-row";
import { Button } from "@/components/ui/button";
import { DESTINATIONS } from "@/constants/destinations";
import { HOME_ROW_SIZE } from "@/constants/hotel-filters";
import { searchUrl } from "@/lib/hotels/filters-url";
import type { HotelFilters } from "@/types/hotel";

interface DestinationSectionsProps {
  filters: HotelFilters;
}

export function DestinationSections({ filters }: DestinationSectionsProps) {
  return (
    <div className="space-y-12">
      {DESTINATIONS.map((country) => (
        <section key={country} aria-label={`Stays in ${country}`} className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl font-semibold tracking-tight">Stays in {country}</h3>
            <Button asChild variant="ghost" className="rounded-full">
              <Link href={searchUrl(country, filters)}>View all</Link>
            </Button>
          </div>
          <HotelRow query={{ ...filters, country, limit: HOME_ROW_SIZE }} />
        </section>
      ))}
    </div>
  );
}
