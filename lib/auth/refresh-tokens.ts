import axios from "axios";
import { publicEnv } from "@/lib/env/public-env";
import type { ApiEnvelope, RawTokenResponse } from "@/types/auth";
import { getRefreshToken, saveTokens } from "./token-storage";
import { toTokenPair } from "./token-pair";
import { UnauthenticatedError } from "./unauthenticated-error";

let inFlight: Promise<string> | null = null;

async function requestNewTokens(): Promise<string> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new UnauthenticatedError();

  const response = await axios.post<ApiEnvelope<RawTokenResponse>>(
    `${publicEnv.NEXT_PUBLIC_GATEWAY_URL}/refresh-token`,
    { refresh_token: refreshToken },
  );
  const tokens = toTokenPair(response.data.data);
  saveTokens(tokens);
  return tokens.accessToken;
}

export function refreshAccessToken(): Promise<string> {
  inFlight ??= requestNewTokens().finally(() => {
    inFlight = null;
  });
  return inFlight;
}
