import { cn } from "cn";
import type { ComponentProps } from "react";
import type { getDefaultClassNames } from "react-day-picker";
import type { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";

type DefaultClassNames = ReturnType<typeof getDefaultClassNames>;
type ButtonVariant = ComponentProps<typeof Button>["variant"];

interface CalendarClassNameOptions {
  defaults: DefaultClassNames;
  buttonVariant: ButtonVariant;
  captionLayout: string;
  showWeekNumber?: boolean;
}

const NAV_BUTTON = "size-(--cell-size) p-0 select-none aria-disabled:opacity-50";
const RANGE_EDGE = "relative isolate z-0 bg-muted after:absolute after:inset-y-0 after:w-4 after:bg-muted";
const CAPTION_DROPDOWN =
  "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground";
const DAY_BASE =
  "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)";

export function buildCalendarClassNames(options: CalendarClassNameOptions) {
  const { defaults, buttonVariant, captionLayout, showWeekNumber } = options;
  const firstDayRounding = showWeekNumber
    ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)"
    : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)";

  return {
    root: cn("w-fit", defaults.root),
    months: cn("relative flex flex-col gap-4 md:flex-row", defaults.months),
    month: cn("flex w-full flex-col gap-4", defaults.month),
    nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaults.nav),
    button_previous: cn(buttonVariants({ variant: buttonVariant }), NAV_BUTTON, defaults.button_previous),
    button_next: cn(buttonVariants({ variant: buttonVariant }), NAV_BUTTON, defaults.button_next),
    month_caption: cn(
      "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
      defaults.month_caption,
    ),
    dropdowns: cn(
      "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
      defaults.dropdowns,
    ),
    dropdown_root: cn("relative rounded-(--cell-radius)", defaults.dropdown_root),
    dropdown: cn("absolute inset-0 bg-popover opacity-0", defaults.dropdown),
    caption_label: cn(
      "font-medium select-none",
      captionLayout === "label" ? "text-sm" : CAPTION_DROPDOWN,
      defaults.caption_label,
    ),
    month_grid: cn("w-full border-collapse", defaults.month_grid),
    weekdays: cn("flex", defaults.weekdays),
    weekday: cn(
      "flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none",
      defaults.weekday,
    ),
    week: cn("mt-2 flex w-full", defaults.week),
    week_number_header: cn("w-(--cell-size) select-none", defaults.week_number_header),
    week_number: cn("text-[0.8rem] text-muted-foreground select-none", defaults.week_number),
    day: cn(DAY_BASE, firstDayRounding, defaults.day),
    range_start: cn(RANGE_EDGE, "rounded-l-(--cell-radius) after:right-0", defaults.range_start),
    range_middle: cn("rounded-none", defaults.range_middle),
    range_end: cn(RANGE_EDGE, "rounded-r-(--cell-radius) after:left-0", defaults.range_end),
    today: cn("rounded-(--cell-radius) bg-muted text-foreground data-[selected=true]:rounded-none", defaults.today),
    outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaults.outside),
    disabled: cn("text-muted-foreground opacity-50", defaults.disabled),
    hidden: cn("invisible", defaults.hidden),
  };
}
