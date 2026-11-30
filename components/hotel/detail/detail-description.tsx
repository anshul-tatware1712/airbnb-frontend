"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DetailDescriptionProps {
  text: string | null;
}

export function DetailDescription({ text }: DetailDescriptionProps) {
  const [expanded, setExpanded] = useState(false);
  if (!text) return null;

  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">About this place</h2>
      <p className={cn("leading-7 whitespace-pre-line text-muted-foreground", !expanded && "line-clamp-5")}>{text}</p>
      {text.length > 300 && (
        <Button variant="link" className="h-auto p-0" onClick={() => setExpanded((value) => !value)}>
          {expanded ? "Show less" : "Show more"}
        </Button>
      )}
    </section>
  );
}
