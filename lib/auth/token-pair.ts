import type { RawTokenResponse, TokenPair } from "@/types/auth";

export function toTokenPair(raw: RawTokenResponse): TokenPair {
  return {
    accessToken: raw.access_token,
    accessTokenExpiresAt: new Date(raw.access_token_expires_at),
    refreshToken: raw.refresh_token,
    refreshTokenExpiresAt: new Date(raw.refresh_token_expires_at),
  };
}
