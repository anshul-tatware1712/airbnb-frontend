"use client";

import { useState } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MARKETS } from "@/constants/markets";
import { cityLabel } from "@/lib/search/search-labels";
import type { SearchFieldProps } from "@/types/search";
import { SearchFieldTrigger } from "./search-field-trigger";

interface WhereFieldProps extends SearchFieldProps {
  className?: string;
}

export function WhereField({ draft, onChange, className }: WhereFieldProps) {
  const [open, setOpen] = useState(false);

  const choose = (city: string | null) => {
    onChange({ city });
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <SearchFieldTrigger label="Where" value={cityLabel(draft)} className={className} />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-0">
        <Command>
          <CommandInput placeholder="Search destinations" />
          <CommandList>
            <CommandEmpty>No destinations found.</CommandEmpty>
            <CommandGroup heading="Popular destinations">
              <CommandItem value="Anywhere" onSelect={() => choose(null)}>
                Anywhere
              </CommandItem>
              {MARKETS.map((market) => (
                <CommandItem key={market.city} value={market.city} onSelect={() => choose(market.city)}>
                  {market.city}
                  <span className="ml-auto text-xs text-muted-foreground">{market.country}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
