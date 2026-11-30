"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SORT_OPTIONS } from "@/constants/hotel-filters";
import type { HotelSort } from "@/types/hotel";

interface SortFilterProps {
  value: HotelSort;
  onChange: (sort: HotelSort) => void;
}

export function SortFilter({ value, onChange }: SortFilterProps) {
  return (
    <Select value={value} onValueChange={(next) => onChange(next as HotelSort)}>
      <SelectTrigger className="h-10 w-48 rounded-full px-4" aria-label="Sort stays">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
