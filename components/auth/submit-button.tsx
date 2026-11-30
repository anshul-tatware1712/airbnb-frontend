"use client";

import { Loader2Icon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  pending: boolean;
  children: ReactNode;
}

export function SubmitButton({ pending, children }: SubmitButtonProps) {
  return (
    <Button type="submit" size="lg" className="h-11 w-full" disabled={pending}>
      {pending && <Loader2Icon className="animate-spin" />}
      {children}
    </Button>
  );
}
