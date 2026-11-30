import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { CoverflowSlide } from "./types";

interface CoverflowCaptionProps {
  slide: CoverflowSlide | undefined;
}

export function CoverflowCaption({ slide }: CoverflowCaptionProps) {
  if (!slide?.title) return null;

  return (
    <div className="mt-2 flex flex-col items-center px-6 duration-300 animate-in fade-in">
      <p className="text-[15px] font-semibold tracking-tight text-foreground">{slide.title}</p>
      {slide.subtitle && <p className="mt-1 text-[13px] text-muted-foreground">{slide.subtitle}</p>}
      {slide.meta && slide.meta.length > 0 && (
        <dl className="mt-4 w-full max-w-[230px] text-[12px]">
          {slide.meta.map((row) => (
            <div key={row.label} className="flex justify-between py-[5px]">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="font-medium text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {slide.href && (
        <Button asChild size="sm" className="mt-4 rounded-full">
          <Link href={slide.href}>View stay</Link>
        </Button>
      )}
    </div>
  );
}
