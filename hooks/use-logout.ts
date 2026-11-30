"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { ROUTES } from "@/constants/routes";
import { SESSION_QUERY_KEY } from "@/constants/query-keys";
import { logout } from "@/lib/auth/auth-api";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useCallback(() => {
    logout();
    queryClient.clear();
    queryClient.setQueryData(SESSION_QUERY_KEY, null);
    router.push(ROUTES.home);
  }, [queryClient, router]);
}
