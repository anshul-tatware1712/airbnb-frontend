"use client";

import { useQuery } from "@tanstack/react-query";
import { SESSION_QUERY_KEY } from "@/constants/query-keys";
import { fetchSessionUser } from "@/lib/auth/auth-api";
import type { SessionUser } from "@/types/session";

export function useSessionUser(): SessionUser | null {
  const { data } = useQuery({
    queryKey: SESSION_QUERY_KEY,
    queryFn: fetchSessionUser,
    staleTime: Infinity,
    retry: false,
  });
  return data ?? null;
}
