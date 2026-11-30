import { describe, expect, it } from "vitest";
import { hostEntry } from "./host-entry";

describe("hostEntry", () => {
  it("invites logged-out visitors and plain users to become a host", () => {
    expect(hostEntry(null)).toEqual({ label: "Become a host", href: "/host/onboarding" });
    expect(hostEntry({ name: "Asha", role: "user" }).label).toBe("Become a host");
  });

  it("sends hosts to their listings", () => {
    expect(hostEntry({ name: "Asha", role: "host" })).toEqual({
      label: "Switch to hosting",
      href: "/host/listings",
    });
  });
});
