import { api } from "@/lib/api/http-client";
import type { LoginValues, SignupValues } from "@/lib/validators/auth";
import type { RawTokenResponse, UserProfile } from "@/types/auth";
import type { SessionUser } from "@/types/session";
import { decodeAccessToken } from "./jwt";
import { refreshAccessToken } from "./refresh-tokens";
import { toTokenPair } from "./token-pair";
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "./token-storage";
import { UnauthenticatedError } from "./unauthenticated-error";

export async function login(values: LoginValues): Promise<void> {
  const raw = await api.post<RawTokenResponse>("/login", values);
  saveTokens(toTokenPair(raw));
}

export async function signup(values: SignupValues): Promise<void> {
  await api.post("/signup", values);
  await login({ email: values.email, password: values.password });
}

export async function exchangeGoogleCode(code: string, state: string): Promise<void> {
  const raw = await api.get<RawTokenResponse>("/auth/google/callback", {
    params: { code, state },
    withCredentials: true,
  });
  saveTokens(toTokenPair(raw));
}

export function logout(): void {
  clearTokens();
}

async function currentAccessToken(): Promise<string | null> {
  const stored = getAccessToken();
  if (stored) return stored;
  return getRefreshToken() ? refreshAccessToken() : null;
}

export async function fetchSessionUser(): Promise<SessionUser | null> {
  try {
    const token = await currentAccessToken();
    const claims = token ? decodeAccessToken(token) : null;
    if (!token || !claims) return null;

    const profile = await api.get<UserProfile>(`/users/${claims.userId}`);
    const role = decodeAccessToken(getAccessToken() ?? token)?.role ?? claims.role;
    return { name: profile.name || profile.email, role };
  } catch (error) {
    if (error instanceof UnauthenticatedError) return null;
    throw error;
  }
}
