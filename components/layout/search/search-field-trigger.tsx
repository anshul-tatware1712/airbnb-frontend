import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface SearchFieldTriggerProps extends ComponentProps<"button"> {
  label: string;
  value: string;
}

export function SearchFieldTrigger({ label, value, className, ...props }: SearchFieldTriggerProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex flex-col items-start rounded-full px-5 py-2 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      <span className="w-full truncate text-xs font-semibold">{label}</span>
      <span className="w-full truncate text-sm text-muted-foreground">{value}</span>
    </button>
  );
}
