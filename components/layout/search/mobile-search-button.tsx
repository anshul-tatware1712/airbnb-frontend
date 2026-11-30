"use client";

import { SearchIcon } from "@animateicons/react/lucide";

interface MobileSearchButtonProps {
  onClick: () => void;
}

export function MobileSearchButton({ onClick }: MobileSearchButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 flex-1 items-center gap-3 rounded-full border bg-card px-4 text-left text-sm shadow-sm md:hidden"
    >
      <SearchIcon size={18} />
      <span className="font-medium">Start your search</span>
    </button>
  );
}
