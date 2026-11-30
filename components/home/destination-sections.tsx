"use client";

import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { DESTINATIONS } from "@/constants/destinations";
import { HOME_ROW_SIZE } from "@/constants/hotel-filters";
import { HotelRow } from "@/components/hotel/hotel-row";
import { searchUrl } from "@/lib/hotels/filters-url";
import type { HotelFilters } from "@/types/hotel";

const INITIALLY_OPEN = DESTINATIONS.slice(0, 2);

interface DestinationSectionsProps {
  filters: HotelFilters;
}

export function DestinationSections({ filters }: DestinationSectionsProps) {
  return (
    <Accordion type="multiple" defaultValue={[...INITIALLY_OPEN]} className="w-full">
      {DESTINATIONS.map((country) => (
        <AccordionItem key={country} value={country}>
          <AccordionTrigger className="text-lg font-semibold">Stays in {country}</AccordionTrigger>
          <AccordionContent className="space-y-4 [&_a]:no-underline!">
            <HotelRow query={{ ...filters, country, limit: HOME_ROW_SIZE }} />
            <Button asChild variant="outline" className="rounded-full">
              <Link href={searchUrl(country, filters)}>View all stays in {country}</Link>
            </Button>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
