"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "@animateicons/react/lucide";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import { THEME_OPTIONS } from "@/constants/theme";
import { cn } from "@/lib/utils";

const ICON_SIZE = 16;

const THEME_ICONS: Record<(typeof THEME_OPTIONS)[number]["value"], ReactNode> = {
  light: <SunIcon size={ICON_SIZE} />,
  dark: <MoonIcon size={ICON_SIZE} />,
  system: <MonitorIcon size={ICON_SIZE} />,
};

export function ThemeSegmented() {
  const { theme, setTheme } = useTheme();

  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
      {THEME_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={theme === option.value}
          onClick={() => setTheme(option.value)}
          className={cn(
            "flex items-center justify-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
            theme === option.value ? "bg-background font-medium shadow-sm" : "text-muted-foreground",
          )}
        >
          {THEME_ICONS[option.value]}
          {option.label}
        </button>
      ))}
    </div>
  );
}
