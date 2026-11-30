"use client";

import { AnimatePresence, motion } from "motion/react";
import type { SearchFieldProps } from "@/types/search";
import { SearchDock } from "./search-dock";
import { SearchFields } from "./search-fields";

interface HeaderSearchProps extends SearchFieldProps {
  collapsed: boolean;
  onExpand: () => void;
  onSubmit: () => void;
}

export function HeaderSearch({ collapsed, onExpand, draft, onChange, onSubmit }: HeaderSearchProps) {
  return (
    <div className="hidden md:flex">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={collapsed ? "dock" : "pill"}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
        >
          {collapsed ? (
            <SearchDock onExpand={onExpand} />
          ) : (
            <div className="rounded-full border bg-card p-1 shadow-sm">
              <SearchFields orientation="inline" draft={draft} onChange={onChange} onSubmit={onSubmit} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
