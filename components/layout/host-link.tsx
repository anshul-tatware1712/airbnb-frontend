import Link from "next/link";
import { Button } from "@/components/ui/button";
import { hostEntry } from "@/lib/session/host-entry";
import type { SessionUser } from "@/types/session";

interface HostLinkProps {
  user: SessionUser | null;
}

export function HostLink({ user }: HostLinkProps) {
  const entry = hostEntry(user);

  return (
    <Button asChild variant="ghost" className="hidden rounded-full lg:inline-flex">
      <Link href={entry.href}>{entry.label}</Link>
    </Button>
  );
}
