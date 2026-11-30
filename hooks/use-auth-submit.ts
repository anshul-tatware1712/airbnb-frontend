"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SESSION_QUERY_KEY } from "@/constants/query-keys";

export function useAuthSubmit<V>(submit: (values: V) => Promise<void>, onSuccess: () => void) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY });
      onSuccess();
    },
  });

  return { submit: mutation.mutate, pending: mutation.isPending, error: mutation.error?.message ?? null };
}
