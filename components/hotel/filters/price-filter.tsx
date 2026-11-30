"use client";

import { BanknoteIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatPrice } from "@/lib/format/currency";
import { FilterChip } from "./filter-chip";

interface PriceFilterProps {
  value: number | null;
  currency: string;
  onChange: (maxPrice: number | null) => void;
}

export function PriceFilter({ value, currency, onChange }: PriceFilterProps) {
  const [draft, setDraft] = useState(value ? String(value) : "");

  const apply = () => onChange(Number(draft) > 0 ? Number(draft) : null);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <FilterChip selected={value !== null}>
          <BanknoteIcon className="size-4" aria-hidden />
          {value ? `Up to ${formatPrice(value, currency)}` : "Max price"}
        </FilterChip>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 space-y-3">
        <Label htmlFor="max-price">Maximum per night ({currency})</Label>
        <Input
          id="max-price"
          type="number"
          min={1}
          inputMode="numeric"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && apply()}
        />
        <Button className="w-full" onClick={apply}>
          Apply
        </Button>
      </PopoverContent>
    </Popover>
  );
}
