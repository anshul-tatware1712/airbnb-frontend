import Link from "next/link";
import { HouseIcon } from "@animateicons/react/lucide";
import { SITE_NAME } from "@/constants/site";
import { ROUTES } from "@/constants/routes";

export function Logo() {
  return (
    <Link href={ROUTES.home} className="flex items-center gap-2 text-primary" aria-label={`${SITE_NAME} home`}>
      <HouseIcon size={28} />
      <span className="hidden text-xl font-semibold tracking-tight sm:inline">{SITE_NAME}</span>
    </Link>
  );
}
