import { ROUTES } from "@/constants/routes";

const SAFE_PATH = /^\/(?![/\\])/;

export function safeRedirectPath(value: string | null | undefined): string {
  if (!value || !SAFE_PATH.test(value)) return ROUTES.home;
  return value;
}

export function loginHref(next: string): string {
  return `${ROUTES.login}?next=${encodeURIComponent(safeRedirectPath(next))}`;
}
