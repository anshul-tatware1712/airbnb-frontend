"use client";

import { FILTER_AMENITIES } from "@/constants/hotel-filters";
import { AMENITY_ICONS, AMENITY_LABELS } from "./amenity-icons";
import { FilterChip } from "./filter-chip";

interface AmenitiesFilterProps {
  value: string[];
  onChange: (amenities: string[]) => void;
}

export function AmenitiesFilter({ value, onChange }: AmenitiesFilterProps) {
  const toggle = (amenity: string) => {
    onChange(value.includes(amenity) ? value.filter((item) => item !== amenity) : [...value, amenity]);
  };

  return (
    <div role="group" aria-label="Amenities" className="flex gap-2 overflow-x-auto py-1">
      {FILTER_AMENITIES.map((amenity) => {
        const Icon = AMENITY_ICONS[amenity];
        return (
          <FilterChip key={amenity} selected={value.includes(amenity)} onClick={() => toggle(amenity)}>
            {Icon && <Icon className="size-4" aria-hidden />}
            {AMENITY_LABELS[amenity] ?? amenity}
          </FilterChip>
        );
      })}
    </div>
  );
}
