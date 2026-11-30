"use client";

import Image from "next/image";
import { useState } from "react";

interface CoverflowImageProps {
  src: string;
  alt: string;
}

export function CoverflowImage({ src, alt }: CoverflowImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <div role="img" aria-label={alt} className="size-full bg-muted" />;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 640px) 260px, 22vw"
      draggable={false}
      onError={() => setFailed(true)}
      className="select-none object-cover"
    />
  );
}
