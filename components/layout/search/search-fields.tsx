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
const INLINE_WHERE = "w-44 shrink-0";
const INLINE_WHEN = "w-40 shrink-0";
const INLINE_WHO = "w-36 shrink-0";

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
      <WhereField draft={draft} onChange={onChange} className={INLINE_WHERE} />
      <Separator orientation="vertical" className="h-6" />
      <WhenField draft={draft} onChange={onChange} className={INLINE_WHEN} />
      <Separator orientation="vertical" className="h-6" />
      <GuestsField draft={draft} onChange={onChange} className={INLINE_WHO} />
      <Button type="button" size="icon" className="ml-1 size-11 rounded-full" aria-label="Search" onClick={onSubmit}>
        <SearchIcon size={18} />
      </Button>
    </div>
  );
}
