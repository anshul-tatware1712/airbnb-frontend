"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { EMPTY_SEARCH_DRAFT, buildSearchHref } from "@/lib/search/search-draft";
import type { SearchDraft } from "@/types/search";

export function useSearchDraft() {
  const router = useRouter();
  const [draft, setDraft] = useState<SearchDraft>(EMPTY_SEARCH_DRAFT);

  const update = useCallback((patch: Partial<SearchDraft>) => {
    setDraft((current) => ({ ...current, ...patch }));
  }, []);

  const submit = useCallback(() => router.push(buildSearchHref(draft)), [router, draft]);

  return { draft, update, submit };
}
