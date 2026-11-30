"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "sonner";
import { SESSION_QUERY_KEY } from "@/constants/query-keys";
import { onSessionExpired } from "@/lib/auth/session-events";

export function SessionExpiredListener() {
  const queryClient = useQueryClient();

  useEffect(
    () =>
      onSessionExpired(() => {
        queryClient.clear();
        queryClient.setQueryData(SESSION_QUERY_KEY, null);
        toast.info("Your session expired. Please log in again.");
      }),
    [queryClient],
  );

  return null;
}
