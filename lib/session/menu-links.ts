import { ROUTES } from "@/constants/routes";
import type { SessionUser } from "@/types/session";
import { hostEntry } from "./host-entry";

export interface MenuLink {
  label: string;
  href: string;
}

export function menuLinks(user: SessionUser | null): MenuLink[] {
  const account = user
    ? { label: "Your trips", href: ROUTES.trips }
    : { label: "Log in or sign up", href: ROUTES.login };

  return [
    account,
    hostEntry(user),
    { label: "Terms and conditions", href: ROUTES.terms },
    { label: "Privacy policy", href: ROUTES.privacy },
  ];
}
