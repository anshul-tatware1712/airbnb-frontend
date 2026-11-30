"use client";

import { motion, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";
import { FloatingDockItem } from "./floating-dock-item";
import type { DockItem } from "./floating-dock-item";

interface FloatingDockProps {
  items: DockItem[];
  className?: string;
}

export function FloatingDock({ items, className }: FloatingDockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(event) => mouseX.set(event.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn("flex h-14 items-center gap-3 rounded-full border bg-card px-3 shadow-sm", className)}
    >
      {items.map((item) => (
        <FloatingDockItem key={item.title} item={item} mouseX={mouseX} />
      ))}
    </motion.div>
  );
}
