import { describe, expect, it } from "vitest";
import { menuLinks } from "./menu-links";

describe("menuLinks", () => {
  it("offers login to visitors", () => {
    const labels = menuLinks(null).map((link) => link.label);
    expect(labels).toEqual(["Log in or sign up", "Become a host", "Terms and conditions", "Privacy policy"]);
  });

  it("offers trips and hosting to signed-in users", () => {
    const labels = menuLinks({ name: "Asha", role: "host" }).map((link) => link.label);
    expect(labels).toEqual(["Your trips", "Switch to hosting", "Terms and conditions", "Privacy policy"]);
  });
});
