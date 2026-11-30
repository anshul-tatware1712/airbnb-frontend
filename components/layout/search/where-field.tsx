"use client";

import { useState } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DESTINATIONS } from "@/constants/destinations";
import { countryLabel } from "@/lib/search/search-labels";
import type { SearchFieldProps } from "@/types/search";
import { SearchFieldTrigger } from "./search-field-trigger";

interface WhereFieldProps extends SearchFieldProps {
  className?: string;
}

export function WhereField({ draft, onChange, className }: WhereFieldProps) {
  const [open, setOpen] = useState(false);

  const choose = (country: string | null) => {
    onChange({ country });
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <SearchFieldTrigger label="Where" value={countryLabel(draft)} className={className} />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-0">
        <Command>
          <CommandInput placeholder="Search countries" />
          <CommandList>
            <CommandEmpty>No destinations found.</CommandEmpty>
            <CommandGroup heading="Destinations">
              <CommandItem value="Anywhere" onSelect={() => choose(null)}>
                Anywhere
              </CommandItem>
              {DESTINATIONS.map((country) => (
                <CommandItem key={country} value={country} onSelect={() => choose(country)}>
                  {country}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
