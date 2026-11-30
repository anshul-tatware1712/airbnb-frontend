"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { SearchFieldProps } from "@/types/search";
import { SearchFields } from "./search-fields";

interface SearchSheetProps extends SearchFieldProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
}

export function SearchSheet({ open, onOpenChange, draft, onChange, onSubmit }: SearchSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="top" className="mx-auto w-full max-w-xl rounded-b-2xl sm:inset-x-0">
        <SheetHeader>
          <SheetTitle>Search stays</SheetTitle>
          <SheetDescription>Pick a destination, your dates and how many are travelling.</SheetDescription>
        </SheetHeader>
        <div className="p-4 pt-0">
          <SearchFields orientation="stacked" draft={draft} onChange={onChange} onSubmit={onSubmit} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
