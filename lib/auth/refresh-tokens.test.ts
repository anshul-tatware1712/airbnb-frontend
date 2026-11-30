import axios from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { refreshAccessToken } from "./refresh-tokens";
import { getRefreshToken, saveTokens } from "./token-storage";
import { UnauthenticatedError } from "./unauthenticated-error";

vi.mock("axios", () => ({ default: { post: vi.fn() } }));
vi.mock("./token-storage", () => ({ getRefreshToken: vi.fn(), saveTokens: vi.fn() }));

const RESPONSE = {
  data: {
    data: {
      access_token: "new-access",
      access_token_expires_at: "2026-12-01T00:15:00Z",
      refresh_token: "new-refresh",
      refresh_token_expires_at: "2026-12-08T00:00:00Z",
    },
  },
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getRefreshToken).mockReturnValue("old-refresh");
  vi.mocked(axios.post).mockResolvedValue(RESPONSE);
});

describe("refreshAccessToken", () => {
  it("posts the refresh token and stores the new pair", async () => {
    await expect(refreshAccessToken()).resolves.toBe("new-access");
    expect(axios.post).toHaveBeenCalledWith(expect.stringContaining("/refresh-token"), {
      refresh_token: "old-refresh",
    });
    expect(saveTokens).toHaveBeenCalledWith(
      expect.objectContaining({ accessToken: "new-access", refreshToken: "new-refresh" }),
    );
  });

  it("calls the refresh endpoint only once for parallel callers", async () => {
    const results = await Promise.all([refreshAccessToken(), refreshAccessToken(), refreshAccessToken()]);
    expect(results).toEqual(["new-access", "new-access", "new-access"]);
    expect(axios.post).toHaveBeenCalledTimes(1);
  });

  it("can refresh again after the previous refresh settled", async () => {
    await refreshAccessToken();
    await refreshAccessToken();
    expect(axios.post).toHaveBeenCalledTimes(2);
  });

  it("fails without a refresh token", async () => {
    vi.mocked(getRefreshToken).mockReturnValue(undefined);
    await expect(refreshAccessToken()).rejects.toBeInstanceOf(UnauthenticatedError);
    expect(axios.post).not.toHaveBeenCalled();
  });
});
