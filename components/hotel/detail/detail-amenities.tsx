"use client";

import { CheckIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const PREVIEW_COUNT = 10;

interface DetailAmenitiesProps {
  amenities: string[];
}

export function DetailAmenities({ amenities }: DetailAmenitiesProps) {
  const [showAll, setShowAll] = useState(false);
  if (amenities.length === 0) return null;

  const visible = showAll ? amenities : amenities.slice(0, PREVIEW_COUNT);

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">What this place offers</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {visible.map((amenity) => (
          <li key={amenity} className="flex items-center gap-2 text-sm">
            <CheckIcon className="size-4 shrink-0 text-primary" aria-hidden />
            {amenity}
          </li>
        ))}
      </ul>
      {amenities.length > PREVIEW_COUNT && (
        <Button variant="outline" className="rounded-full" onClick={() => setShowAll((value) => !value)}>
          {showAll ? "Show fewer" : `Show all ${amenities.length} amenities`}
        </Button>
      )}
    </section>
  );
}
