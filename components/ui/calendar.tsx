"use client";

import { cn } from "cn";
import * as React from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import type { Button } from "@/components/ui/button";
import { buildCalendarClassNames } from "./calendar-class-names";
import { CalendarDayButton } from "./calendar-day-button";
import { CalendarChevron, CalendarRoot, CalendarWeekNumber } from "./calendar-parts";

type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};

const BASE_CLASS =
  "group/calendar bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: CalendarProps) {
  const defaults = getDefaultClassNames();
  const baseClassNames = buildCalendarClassNames({
    defaults,
    buttonVariant,
    captionLayout,
    showWeekNumber: props.showWeekNumber,
  });

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(BASE_CLASS, className)}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{ ...baseClassNames, ...classNames }}
      components={{
        Root: CalendarRoot,
        Chevron: CalendarChevron,
        DayButton: (dayProps) => <CalendarDayButton locale={locale} {...dayProps} />,
        WeekNumber: CalendarWeekNumber,
        ...components,
      }}
      {...props}
    />
  );
}

export { Calendar };
