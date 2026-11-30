"use client";

import { MenuIcon } from "@animateicons/react/lucide";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { menuLinks } from "@/lib/session/menu-links";
import type { SessionUser } from "@/types/session";
import { ThemeSegmented } from "./theme-segmented";

interface SideMenuSheetProps {
  user: SessionUser | null;
}

export function SideMenuSheet({ user }: SideMenuSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="size-10 rounded-full" aria-label="Open menu">
          <MenuIcon size={20} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{user ? user.name : "Menu"}</SheetTitle>
          <SheetDescription className="sr-only">Site navigation and appearance settings</SheetDescription>
        </SheetHeader>
        <nav aria-label="Main" className="flex flex-col gap-1 px-4">
          {menuLinks(user).map((link) => (
            <SheetClose key={link.href} asChild>
              <Link href={link.href} className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted">
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto space-y-2 p-4">
          <p className="text-sm font-medium">Theme</p>
          <ThemeSegmented />
        </div>
      </SheetContent>
    </Sheet>
  );
}
