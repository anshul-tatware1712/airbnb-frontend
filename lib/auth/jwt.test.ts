import { describe, expect, it } from "vitest";
import { decodeAccessToken } from "./jwt";
import { loginHref, safeRedirectPath } from "./safe-redirect";
import { fakeJwt } from "./test-support";

const NOW_MS = 1_800_000_000_000;
const inSeconds = (seconds: number) => NOW_MS / 1000 + seconds;

describe("decodeAccessToken", () => {
  it("reads user, role and expiry", () => {
    const token = fakeJwt({ user: 42, role: "host", exp: inSeconds(900) });
    expect(decodeAccessToken(token)).toEqual({ userId: 42, role: "host", expiresAtMs: NOW_MS + 900_000 });
  });

  it("treats unknown roles as a plain user", () => {
    expect(decodeAccessToken(fakeJwt({ user: 1, role: "admin", exp: inSeconds(60) }))?.role).toBe("user");
  });

  it("rejects malformed tokens", () => {
    expect(decodeAccessToken("not-a-token")).toBeNull();
    expect(decodeAccessToken(fakeJwt({ role: "user" }))).toBeNull();
  });
});

describe("safeRedirectPath", () => {
  it("keeps same-site paths", () => {
    expect(safeRedirectPath("/trips?tab=past")).toBe("/trips?tab=past");
  });

  it("falls back home for external or malformed targets", () => {
    expect(safeRedirectPath("https://evil.test")).toBe("/");
    expect(safeRedirectPath("//evil.test")).toBe("/");
    expect(safeRedirectPath("/\\evil.test")).toBe("/");
    expect(safeRedirectPath(null)).toBe("/");
  });

  it("builds a login link that preserves the destination", () => {
    expect(loginHref("/checkout/abc")).toBe("/login?next=%2Fcheckout%2Fabc");
  });
});
