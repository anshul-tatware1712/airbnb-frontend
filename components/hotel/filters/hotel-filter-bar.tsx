"use client";

import { RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEFAULT_FILTERS } from "@/constants/hotel-filters";
import type { HotelFilters } from "@/types/hotel";
import { AmenitiesFilter } from "./amenities-filter";
import { PriceFilter } from "./price-filter";
import { SortFilter } from "./sort-filter";

interface HotelFilterBarProps {
  filters: HotelFilters;
  onChange: (filters: HotelFilters) => void;
  currency?: string;
}

function isDefault(filters: HotelFilters): boolean {
  return (
    filters.maxPrice === DEFAULT_FILTERS.maxPrice &&
    filters.sort === DEFAULT_FILTERS.sort &&
    filters.amenities.length === 0
  );
}

export function HotelFilterBar({ filters, onChange, currency }: HotelFilterBarProps) {
  const patch = (change: Partial<HotelFilters>) => onChange({ ...filters, ...change });

  return (
    <div role="group" aria-label="Filter stays" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {currency && (
            <PriceFilter
              key={`${currency}-${filters.maxPrice}`}
              value={filters.maxPrice}
              currency={currency}
              onChange={(maxPrice) => patch({ maxPrice })}
            />
          )}
        </div>
        <div className="flex items-center gap-2">
          {!isDefault(filters) && (
            <Button variant="ghost" className="rounded-full" onClick={() => onChange(DEFAULT_FILTERS)}>
              <RotateCcwIcon aria-hidden />
              Clear all
            </Button>
          )}
          <SortFilter value={filters.sort} onChange={(sort) => patch({ sort })} />
        </div>
      </div>
      <AmenitiesFilter value={filters.amenities} onChange={(amenities) => patch({ amenities })} />
    </div>
  );
}
