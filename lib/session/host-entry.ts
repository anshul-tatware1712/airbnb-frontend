import { ROUTES } from "@/constants/routes";
import type { SessionUser } from "@/types/session";

interface HostEntry {
  label: string;
  href: string;
}

export function hostEntry(user: SessionUser | null): HostEntry {
  if (user?.role === "host") return { label: "Switch to hosting", href: ROUTES.hostListings };
  return { label: "Become a host", href: ROUTES.becomeHost };
}
