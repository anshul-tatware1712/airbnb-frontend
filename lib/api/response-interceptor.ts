import { isAxiosError } from "axios";
import type { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { emitSessionExpired } from "@/lib/auth/session-events";
import { clearTokens, getAccessToken, getRefreshToken } from "@/lib/auth/token-storage";
import { UnauthenticatedError } from "@/lib/auth/unauthenticated-error";
import { ApiError } from "./api-error";

const AUTH_PATHS = ["/login", "/signup", "/refresh-token", "/auth/google/callback"];
const REJECTING_STATUSES = [400, 401, 403];
const BEARER = "Bearer ";

type RetryableConfig = InternalAxiosRequestConfig & { retried?: boolean };
type ErrorBody = { message?: string; error?: string };

interface ResponseInterceptorDeps {
  retry: (config: InternalAxiosRequestConfig) => Promise<AxiosResponse>;
  refreshTokens: () => Promise<string>;
}

export function toApiError(error: AxiosError<ErrorBody>): ApiError {
  const body = error.response?.data;
  return new ApiError(error.response?.status ?? 0, body?.message ?? body?.error ?? error.message);
}

function isAuthRequest(config: RetryableConfig): boolean {
  return AUTH_PATHS.some((path) => config.url?.startsWith(path));
}

function sentToken(config: RetryableConfig): string {
  return String(config.headers.get("Authorization") ?? "").replace(BEARER, "");
}

function endSession(): never {
  clearTokens();
  emitSessionExpired();
  throw new UnauthenticatedError();
}

function isRefreshRejection(error: unknown): boolean {
  return (
    error instanceof UnauthenticatedError ||
    (isAxiosError(error) && REJECTING_STATUSES.includes(error.response?.status ?? 0))
  );
}

async function freshAccessToken(previous: string, refreshTokens: () => Promise<string>): Promise<string> {
  const current = getAccessToken();
  if (current && current !== previous) return current;
  try {
    return await refreshTokens();
  } catch (error) {
    if (isRefreshRejection(error)) return endSession();
    throw isAxiosError(error) ? toApiError(error) : error;
  }
}

export function createResponseErrorHandler({ retry, refreshTokens }: ResponseInterceptorDeps) {
  return async function onResponseError(error: unknown): Promise<AxiosResponse> {
    if (!isAxiosError(error)) throw error;
    const config = error.config as RetryableConfig | undefined;
    if (error.response?.status !== 401 || !config || isAuthRequest(config)) throw toApiError(error);
    if (!getRefreshToken()) throw new UnauthenticatedError();
    if (config.retried) return endSession();

    config.retried = true;
    const token = await freshAccessToken(sentToken(config), refreshTokens);
    config.headers.set("Authorization", `${BEARER}${token}`);
    return retry(config);
  };
}
