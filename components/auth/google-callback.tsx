"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GOOGLE_NEXT_STORAGE_KEY } from "@/constants/cookies";
import { SESSION_QUERY_KEY } from "@/constants/query-keys";
import { ROUTES } from "@/constants/routes";
import { exchangeGoogleCode } from "@/lib/auth/auth-api";
import { safeRedirectPath } from "@/lib/auth/safe-redirect";

export function GoogleCallback() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const params = useSearchParams();
  const started = useRef(false);
  const [exchangeFailed, setExchangeFailed] = useState(false);
  const code = params.get("code");
  const state = params.get("state");
  const failed = exchangeFailed || !code || !state;

  useEffect(() => {
    if (started.current || !code || !state) return;
    started.current = true;

    exchangeGoogleCode(code, state)
      .then(() => queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY }))
      .then(() => router.replace(safeRedirectPath(sessionStorage.getItem(GOOGLE_NEXT_STORAGE_KEY))))
      .catch(() => setExchangeFailed(true));
  }, [code, state, queryClient, router]);

  if (!failed) return <p className="py-24 text-center text-muted-foreground">Signing you in…</p>;

  return (
    <div className="space-y-3 py-24 text-center">
      <p>Google sign-in did not complete.</p>
      <Link href={ROUTES.login} className="underline">
        Back to log in
      </Link>
    </div>
  );
}
