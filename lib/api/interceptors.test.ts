import { AxiosError, AxiosHeaders } from "axios";
import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { onSessionExpired } from "@/lib/auth/session-events";
import { clearTokens, getAccessToken, getRefreshToken } from "@/lib/auth/token-storage";
import { UnauthenticatedError } from "@/lib/auth/unauthenticated-error";
import { attachAccessToken } from "./request-interceptor";
import { createResponseErrorHandler } from "./response-interceptor";

vi.mock("@/lib/auth/token-storage", () => ({
  getAccessToken: vi.fn(),
  getRefreshToken: vi.fn(),
  clearTokens: vi.fn(),
  saveTokens: vi.fn(),
}));

const retried = { status: 200, data: { data: "retried" } } as AxiosResponse;

interface FailureOptions {
  url?: string;
  sentToken?: string;
  message?: string;
}

function failure(status: number, options: FailureOptions = {}) {
  const { url = "/hotel/api/v1/hotel", sentToken = "old", message = "nope" } = options;
  const headers = new AxiosHeaders({ Authorization: `Bearer ${sentToken}` });
  const config = { url, headers } as InternalAxiosRequestConfig;
  const response = { status, data: { message } } as AxiosResponse;
  return new AxiosError("Request failed", "ERR_BAD_REQUEST", config, null, response);
}

function setup(refreshTokens = vi.fn().mockResolvedValue("new")) {
  const retry = vi.fn().mockResolvedValue(retried);
  return { retry, refreshTokens, handle: createResponseErrorHandler({ retry, refreshTokens }) };
}

const expired = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getAccessToken).mockReturnValue("old");
  vi.mocked(getRefreshToken).mockReturnValue("refresh");
  onSessionExpired(expired);
});

describe("request interceptor", () => {
  it("sends the access token from the cookie", () => {
    const config = { headers: new AxiosHeaders() } as InternalAxiosRequestConfig;
    expect(attachAccessToken(config).headers.get("Authorization")).toBe("Bearer old");
  });

  it("sends no header when signed out", () => {
    vi.mocked(getAccessToken).mockReturnValue(undefined);
    const config = { headers: new AxiosHeaders() } as InternalAxiosRequestConfig;
    expect(attachAccessToken(config).headers.has("Authorization")).toBe(false);
  });
});

describe("response interceptor", () => {
  it("refreshes once on a 401, then retries with the new token", async () => {
    const { handle, retry, refreshTokens } = setup();
    await expect(handle(failure(401))).resolves.toBe(retried);
    expect(refreshTokens).toHaveBeenCalledTimes(1);
    expect(retry.mock.calls[0][0].headers.get("Authorization")).toBe("Bearer new");
  });

  it("skips the refresh when another request already stored a newer token", async () => {
    vi.mocked(getAccessToken).mockReturnValue("newer");
    const { handle, retry, refreshTokens } = setup();
    await handle(failure(401, { sentToken: "old" }));
    expect(refreshTokens).not.toHaveBeenCalled();
    expect(retry.mock.calls[0][0].headers.get("Authorization")).toBe("Bearer newer");
  });

  it("ends the session when the refresh token is rejected", async () => {
    const { handle, retry } = setup(vi.fn().mockRejectedValue(failure(401, { url: "/refresh-token" })));
    await expect(handle(failure(401))).rejects.toBeInstanceOf(UnauthenticatedError);
    expect(clearTokens).toHaveBeenCalled();
    expect(expired).toHaveBeenCalledTimes(1);
    expect(retry).not.toHaveBeenCalled();
  });

  it("keeps the session when the gateway is unavailable", async () => {
    const unavailable = failure(502, { url: "/refresh-token", message: "upstream unavailable" });
    const { handle } = setup(vi.fn().mockRejectedValue(unavailable));
    await expect(handle(failure(401))).rejects.toMatchObject({ status: 502 });
    expect(clearTokens).not.toHaveBeenCalled();
  });

  it("ends the session when a fresh token is still rejected", async () => {
    const { handle } = setup();
    const error = failure(401);
    Object.assign(error.config as object, { retried: true });
    await expect(handle(error)).rejects.toBeInstanceOf(UnauthenticatedError);
    expect(clearTokens).toHaveBeenCalled();
  });

  it("does not refresh or notify when there is no session", async () => {
    vi.mocked(getRefreshToken).mockReturnValue(undefined);
    const { handle, refreshTokens } = setup();
    await expect(handle(failure(401))).rejects.toBeInstanceOf(UnauthenticatedError);
    expect(refreshTokens).not.toHaveBeenCalled();
    expect(expired).not.toHaveBeenCalled();
  });

  it("returns login failures as plain API errors without refreshing", async () => {
    const { handle, refreshTokens } = setup();
    const badLogin = failure(401, { url: "/login", message: "Invalid credentials" });
    await expect(handle(badLogin)).rejects.toMatchObject({
      status: 401,
      message: "Invalid credentials",
    });
    expect(refreshTokens).not.toHaveBeenCalled();
  });

  it("passes other errors through untouched", async () => {
    const { handle, refreshTokens } = setup();
    await expect(handle(failure(404))).rejects.toMatchObject({ status: 404 });
    expect(refreshTokens).not.toHaveBeenCalled();
  });
});
