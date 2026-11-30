"use client";

import { CalendarDaysIcon, MapPinIcon, SearchIcon, UsersIcon } from "@animateicons/react/lucide";
import { FloatingDock } from "@/components/ui/floating-dock";

interface SearchDockProps {
  onExpand: () => void;
}

const ICON_SIZE = 18;

export function SearchDock({ onExpand }: SearchDockProps) {
  const items = [
    { title: "Where", icon: <MapPinIcon size={ICON_SIZE} />, onClick: onExpand },
    { title: "When", icon: <CalendarDaysIcon size={ICON_SIZE} />, onClick: onExpand },
    { title: "Who", icon: <UsersIcon size={ICON_SIZE} />, onClick: onExpand },
    { title: "Search", icon: <SearchIcon size={ICON_SIZE} />, onClick: onExpand },
  ];

  return <FloatingDock items={items} />;
}
