import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { cn } from "cn";
import type { ComponentProps } from "react";
import type { DayPicker } from "react-day-picker";

type PickerComponents = NonNullable<ComponentProps<typeof DayPicker>["components"]>;

export const CalendarRoot: PickerComponents["Root"] = ({ className, rootRef, ...props }) => (
  <div data-slot="calendar" ref={rootRef} className={cn(className)} {...props} />
);

const CHEVRONS = {
  left: ChevronLeftIcon,
  right: ChevronRightIcon,
  up: ChevronDownIcon,
  down: ChevronDownIcon,
};

export const CalendarChevron: PickerComponents["Chevron"] = ({ className, orientation = "down", ...props }) => {
  const Icon = CHEVRONS[orientation];
  return <Icon className={cn("size-4", className)} {...props} />;
};

export const CalendarWeekNumber: PickerComponents["WeekNumber"] = ({ children, ...props }) => (
  <td {...props}>
    <div className="flex size-(--cell-size) items-center justify-center text-center">{children}</div>
  </td>
);
