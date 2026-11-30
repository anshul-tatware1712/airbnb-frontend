"use client";

import { useState } from "react";
import { HotelFilterBar } from "@/components/hotel/filters/hotel-filter-bar";
import { DEFAULT_FILTERS } from "@/constants/hotel-filters";
import { DestinationSections } from "./destination-sections";

export function HomeContent() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  return (
    <section id="destinations" className="mx-auto w-full max-w-7xl space-y-6 px-4 py-12 sm:px-6">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">Explore by destination</h2>
        <HotelFilterBar filters={filters} onChange={setFilters} />
      </div>
      <DestinationSections filters={filters} />
    </section>
  );
}
