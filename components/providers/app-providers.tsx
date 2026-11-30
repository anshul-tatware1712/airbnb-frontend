"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "./query-provider";
import { SessionExpiredListener } from "./session-expired-listener";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <QueryProvider>
          <SessionExpiredListener />
          {children}
          <Toaster richColors />
        </QueryProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
