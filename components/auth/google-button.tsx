"use client";

import { Button } from "@/components/ui/button";
import { GOOGLE_NEXT_STORAGE_KEY } from "@/constants/cookies";
import { publicEnv } from "@/lib/env/public-env";
import { GoogleIcon } from "./google-icon";

interface GoogleButtonProps {
  next: string;
}

export function GoogleButton({ next }: GoogleButtonProps) {
  return (
    <Button asChild variant="outline" size="lg" className="h-11 w-full">
      <a
        href={`${publicEnv.NEXT_PUBLIC_GATEWAY_URL}/auth/google/login`}
        onClick={() => sessionStorage.setItem(GOOGLE_NEXT_STORAGE_KEY, next)}
      >
        <GoogleIcon className="size-4" />
        Continue with Google
      </a>
    </Button>
  );
}
