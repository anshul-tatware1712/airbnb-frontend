import type { UserRole } from "@/types/session";

export interface AccessClaims {
  userId: number;
  role: UserRole;
  expiresAtMs: number;
}

interface RawClaims {
  user?: number;
  role?: string;
  exp?: number;
}

const MS_PER_SECOND = 1000;

function decodePayload(token: string): RawClaims | null {
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
  } catch {
    return null;
  }
}

export function toUserRole(role: string | undefined): UserRole {
  return role === "host" ? "host" : "user";
}

export function decodeAccessToken(token: string): AccessClaims | null {
  const claims = decodePayload(token);
  if (!claims?.user || !claims.exp) return null;
  return { userId: claims.user, role: toUserRole(claims.role), expiresAtMs: claims.exp * MS_PER_SECOND };
}
