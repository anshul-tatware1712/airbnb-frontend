"use client";

import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";

const BASE_SIZE = 36;
const PEAK_SIZE = 56;
const REACH = 120;
const SPRING = { mass: 0.1, stiffness: 150, damping: 12 };

export interface DockItem {
  title: string;
  icon: ReactNode;
  onClick: () => void;
}

function useMagnify(mouseX: MotionValue<number>, ref: RefObject<HTMLDivElement | null>) {
  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.x - bounds.width / 2 : Infinity;
  });
  const target = useTransform(distance, [-REACH, 0, REACH], [BASE_SIZE, PEAK_SIZE, BASE_SIZE]);
  const size = useSpring(target, SPRING);
  const iconScale = useTransform(size, (value) => value / BASE_SIZE);
  return { size, iconScale };
}

interface FloatingDockItemProps {
  item: DockItem;
  mouseX: MotionValue<number>;
}

export function FloatingDockItem({ item, mouseX }: FloatingDockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { size, iconScale } = useMagnify(mouseX, ref);
  const [labelVisible, setLabelVisible] = useState(false);

  return (
    <motion.div ref={ref} style={{ width: size, height: size }} className="relative">
      <button
        type="button"
        aria-label={item.title}
        onClick={item.onClick}
        onMouseEnter={() => setLabelVisible(true)}
        onMouseLeave={() => setLabelVisible(false)}
        onFocus={() => setLabelVisible(true)}
        onBlur={() => setLabelVisible(false)}
        className="absolute inset-0 flex items-center justify-center rounded-full bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <motion.span style={{ scale: iconScale }} className="flex">
          {item.icon}
        </motion.span>
      </button>
      <AnimatePresence>
        {labelVisible && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-md border bg-popover px-2 py-0.5 text-xs whitespace-nowrap text-popover-foreground shadow-sm"
          >
            {item.title}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
