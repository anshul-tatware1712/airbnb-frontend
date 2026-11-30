"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DESTINATIONS } from "@/constants/destinations";

const ANYWHERE = "anywhere";

interface CountrySelectProps {
  value: string | null;
  onChange: (country: string | null) => void;
}

export function CountrySelect({ value, onChange }: CountrySelectProps) {
  return (
    <Select value={value ?? ANYWHERE} onValueChange={(next) => onChange(next === ANYWHERE ? null : next)}>
      <SelectTrigger className="w-48 rounded-full" aria-label="Destination">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ANYWHERE}>Anywhere</SelectItem>
        {DESTINATIONS.map((country) => (
          <SelectItem key={country} value={country}>
            {country}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
