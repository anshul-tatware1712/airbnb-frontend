"use client";

import { useState } from "react";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { useSearchDraft } from "@/hooks/use-search-draft";
import { useSessionUser } from "@/hooks/use-session-user";
import { HostLink } from "./host-link";
import { Logo } from "./logo";
import { ProfileMenu } from "./profile-menu";
import { HeaderSearch } from "./search/header-search";
import { MobileSearchButton } from "./search/mobile-search-button";
import { SearchSheet } from "./search/search-sheet";
import { SideMenuSheet } from "./side-menu-sheet";

export function SiteHeader() {
  const user = useSessionUser();
  const { sentinelRef, scrolled } = useScrolledPast();
  const { draft, update, submit } = useSearchDraft();
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSubmit = () => {
    setSearchOpen(false);
    submit();
  };

  return (
    <>
      <div ref={sentinelRef} aria-hidden className="pointer-events-none absolute top-24 h-px w-full" />
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          <Logo />
          <HeaderSearch
            collapsed={scrolled}
            onExpand={() => setSearchOpen(true)}
            draft={draft}
            onChange={update}
            onSubmit={handleSubmit}
          />
          <MobileSearchButton onClick={() => setSearchOpen(true)} />
          <div className="flex items-center gap-2 md:justify-self-end">
            <HostLink user={user} />
            <ProfileMenu user={user} />
            <SideMenuSheet user={user} />
          </div>
        </div>
      </header>
      <SearchSheet
        open={searchOpen}
        onOpenChange={setSearchOpen}
        draft={draft}
        onChange={update}
        onSubmit={handleSubmit}
      />
    </>
  );
}
