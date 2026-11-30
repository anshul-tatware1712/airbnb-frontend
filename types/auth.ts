export interface ApiEnvelope<T> {
  data: T;
}

export interface RawTokenResponse {
  access_token: string;
  access_token_expires_at: string;
  refresh_token: string;
  refresh_token_expires_at: string;
}

export interface TokenPair {
  accessToken: string;
  accessTokenExpiresAt: Date;
  refreshToken: string;
  refreshTokenExpiresAt: Date;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
}
