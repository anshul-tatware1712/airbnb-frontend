"use client";

import { Button } from "@/components/ui/button";
import { DEFAULT_FILTERS } from "@/constants/hotel-filters";
import type { HotelFilters } from "@/types/hotel";
import { AmenitiesFilter } from "./amenities-filter";
import { PriceFilter } from "./price-filter";
import { RatingFilter } from "./rating-filter";
import { SortFilter } from "./sort-filter";

interface HotelFilterBarProps {
  filters: HotelFilters;
  onChange: (filters: HotelFilters) => void;
  currency?: string;
}

function isDefault(filters: HotelFilters): boolean {
  return (
    filters.minStars === DEFAULT_FILTERS.minStars &&
    filters.maxPrice === DEFAULT_FILTERS.maxPrice &&
    filters.sort === DEFAULT_FILTERS.sort &&
    filters.amenities.length === 0
  );
}

export function HotelFilterBar({ filters, onChange, currency }: HotelFilterBarProps) {
  const patch = (change: Partial<HotelFilters>) => onChange({ ...filters, ...change });

  return (
    <div role="group" aria-label="Filter stays" className="flex flex-wrap items-center gap-2">
      <RatingFilter value={filters.minStars} onChange={(minStars) => patch({ minStars })} />
      {currency && (
        <PriceFilter
          key={`${currency}-${filters.maxPrice}`}
          value={filters.maxPrice}
          currency={currency}
          onChange={(maxPrice) => patch({ maxPrice })}
        />
      )}
      <AmenitiesFilter value={filters.amenities} onChange={(amenities) => patch({ amenities })} />
      <SortFilter value={filters.sort} onChange={(sort) => patch({ sort })} />
      {!isDefault(filters) && (
        <Button variant="ghost" className="rounded-full" onClick={() => onChange(DEFAULT_FILTERS)}>
          Clear all
        </Button>
      )}
    </div>
  );
}
