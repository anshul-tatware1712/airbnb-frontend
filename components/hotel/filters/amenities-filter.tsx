"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FILTER_AMENITIES } from "@/constants/hotel-filters";

interface AmenitiesFilterProps {
  value: string[];
  onChange: (amenities: string[]) => void;
}

export function AmenitiesFilter({ value, onChange }: AmenitiesFilterProps) {
  const toggle = (amenity: string, checked: boolean) => {
    onChange(checked ? [...value, amenity] : value.filter((item) => item !== amenity));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="rounded-full">
          Amenities{value.length > 0 && ` · ${value.length}`}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 space-y-3">
        {FILTER_AMENITIES.map((amenity) => (
          <div key={amenity} className="flex items-center gap-2">
            <Checkbox
              id={`amenity-${amenity}`}
              checked={value.includes(amenity)}
              onCheckedChange={(checked) => toggle(amenity, checked === true)}
            />
            <Label htmlFor={`amenity-${amenity}`} className="font-normal">
              {amenity}
            </Label>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}
