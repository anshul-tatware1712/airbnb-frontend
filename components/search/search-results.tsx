"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { HotelCard } from "@/components/hotel/hotel-card";
import { HotelCardSkeleton } from "@/components/hotel/hotel-card-skeleton";
import { HotelFilterBar } from "@/components/hotel/filters/hotel-filter-bar";
import { SEARCH_PAGE_SIZE } from "@/constants/hotel-filters";
import { useHotels } from "@/hooks/use-hotels";
import { currencyForCountry } from "@/lib/format/currency";
import { parseFilters, searchUrl } from "@/lib/hotels/filters-url";
import type { HotelFilters } from "@/types/hotel";
import { CountrySelect } from "./country-select";
import { SearchPagination } from "./search-pagination";

const GRID = "grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

function parsePage(value: string | null): number {
  const page = Math.floor(Number(value));
  return Number.isFinite(page) && page > 1 ? page : 1;
}

export function SearchResults() {
  const router = useRouter();
  const params = useSearchParams();
  const country = params.get("country");
  const filters = parseFilters(params);
  const page = parsePage(params.get("page"));

  const { data, isPending, isError } = useHotels({
    ...filters,
    country,
    limit: SEARCH_PAGE_SIZE + 1,
    offset: (page - 1) * SEARCH_PAGE_SIZE,
  });
  const hotels = data?.slice(0, SEARCH_PAGE_SIZE) ?? [];

  const update = (nextCountry: string | null, nextFilters: HotelFilters) => {
    router.replace(searchUrl(nextCountry, nextFilters));
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{country ? `Stays in ${country}` : "All stays"}</h1>
      <div className="flex flex-wrap items-center gap-2">
        <CountrySelect value={country} onChange={(next) => update(next, filters)} />
        <HotelFilterBar
          filters={filters}
          currency={country ? currencyForCountry(country) : undefined}
          onChange={(next) => update(country, next)}
        />
      </div>
      {isError && <p className="py-12 text-center text-muted-foreground">We could not load stays. Please try again.</p>}
      {!isError && !isPending && hotels.length === 0 && (
        <p className="py-12 text-center text-muted-foreground">No stays match these filters.</p>
      )}
      <div className={GRID}>
        {isPending
          ? Array.from({ length: SEARCH_PAGE_SIZE }, (_, index) => <HotelCardSkeleton key={index} />)
          : hotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
      </div>
      <SearchPagination
        page={page}
        hasNext={(data?.length ?? 0) > SEARCH_PAGE_SIZE}
        hrefFor={(target) => searchUrl(country, filters, target)}
      />
    </div>
  );
}
