"use client";

import { SearchIcon } from "@animateicons/react/lucide";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { SearchFieldProps } from "@/types/search";
import { GuestsField } from "./guests-field";
import { WhenField } from "./when-field";
import { WhereField } from "./where-field";

interface SearchFieldsProps extends SearchFieldProps {
  orientation: "inline" | "stacked";
  onSubmit: () => void;
}

const STACKED_FIELD = "w-full rounded-xl border px-4";

export function SearchFields({ orientation, draft, onChange, onSubmit }: SearchFieldsProps) {
  if (orientation === "stacked") {
    return (
      <div className="grid gap-3">
        <WhereField draft={draft} onChange={onChange} className={STACKED_FIELD} />
        <WhenField draft={draft} onChange={onChange} className={STACKED_FIELD} />
        <GuestsField draft={draft} onChange={onChange} className={STACKED_FIELD} />
        <Button type="button" size="lg" className="h-11 w-full" onClick={onSubmit}>
          Search
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center">
      <WhereField draft={draft} onChange={onChange} />
      <Separator orientation="vertical" className="h-6" />
      <WhenField draft={draft} onChange={onChange} />
      <Separator orientation="vertical" className="h-6" />
      <GuestsField draft={draft} onChange={onChange} />
      <Button type="button" size="icon" className="ml-1 size-11 rounded-full" aria-label="Search" onClick={onSubmit}>
        <SearchIcon size={18} />
      </Button>
    </div>
  );
}
