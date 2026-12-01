"use client";

import { CheckIcon } from "lucide-react";
import { ROOM_TYPE_INFO } from "@/constants/stay";
import { formatPrice } from "@/lib/format/currency";
import { cn } from "@/lib/utils";
import type { RoomCategory } from "@/types/hotel";

interface RoomTypeSelectorProps {
  categories: RoomCategory[];
  selectedId: number | null;
  currency: string;
  onSelect: (id: number) => void;
}

export function RoomTypeSelector({ categories, selectedId, currency, onSelect }: RoomTypeSelectorProps) {
  if (categories.length === 0) return null;
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-semibold">Room type</legend>
      {categories.map((category) => {
        const info = ROOM_TYPE_INFO[category.roomType];
        const selected = category.id === selectedId;
        return (
          <button
            key={category.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(category.id)}
            className={cn(
              "flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition",
              selected ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:border-foreground/40",
            )}
          >
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                {info.label}
                {selected && <CheckIcon className="size-4 text-primary" aria-hidden />}
              </span>
              <span className="block truncate text-xs text-muted-foreground">{info.blurb}</span>
            </span>
            <span className="shrink-0 text-right text-sm">
              <span className="font-semibold">{formatPrice(category.price, currency)}</span>
              <span className="block text-xs text-muted-foreground">per night</span>
            </span>
          </button>
        );
      })}
    </fieldset>
  );
}
