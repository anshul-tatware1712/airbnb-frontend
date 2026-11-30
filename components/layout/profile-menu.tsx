"use client";

import { CircleUserIcon } from "@animateicons/react/lucide";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { menuLinks } from "@/lib/session/menu-links";
import { useLogout } from "@/hooks/use-logout";
import type { SessionUser } from "@/types/session";
import { ThemeMenuItems } from "./theme-menu-items";

interface ProfileMenuProps {
  user: SessionUser | null;
}

export function ProfileMenu({ user }: ProfileMenuProps) {
  const logout = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="size-10 rounded-full" aria-label="Open account menu">
          <CircleUserIcon size={20} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        {user && <DropdownMenuLabel>{user.name}</DropdownMenuLabel>}
        {menuLinks(user).map((link) => (
          <DropdownMenuItem key={link.href} asChild>
            <Link href={link.href}>{link.label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <ThemeMenuItems />
        {user && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={logout}>Log out</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
