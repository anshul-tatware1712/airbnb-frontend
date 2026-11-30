import { describe, expect, it } from "vitest";
import { EMPTY_SEARCH_DRAFT, buildSearchHref } from "./search-draft";
import { cityLabel, datesLabel, guestsLabel } from "./search-labels";

describe("buildSearchHref", () => {
  it("returns the bare search route for an empty draft", () => {
    expect(buildSearchHref(EMPTY_SEARCH_DRAFT)).toBe("/search");
  });

  it("encodes city, dates and guests", () => {
    const href = buildSearchHref({ city: "Rio De Janeiro", checkIn: "2026-12-24", checkOut: "2026-12-26", guests: 4 });
    expect(href).toBe("/search?city=Rio+De+Janeiro&checkIn=2026-12-24&checkOut=2026-12-26&guests=4");
  });

  it("ignores a half-picked date range", () => {
    expect(buildSearchHref({ ...EMPTY_SEARCH_DRAFT, checkIn: "2026-12-24" })).toBe("/search");
  });
});

describe("search labels", () => {
  it("describes an empty draft", () => {
    expect(cityLabel(EMPTY_SEARCH_DRAFT)).toBe("Anywhere");
    expect(datesLabel(EMPTY_SEARCH_DRAFT)).toBe("Any week");
    expect(guestsLabel(EMPTY_SEARCH_DRAFT)).toBe("Add guests");
  });

  it("describes a filled draft", () => {
    const draft = { city: "Porto", checkIn: "2026-12-24", checkOut: "2027-01-02", guests: 1 };
    expect(cityLabel(draft)).toBe("Porto");
    expect(datesLabel(draft)).toBe("24 Dec – 2 Jan");
    expect(guestsLabel(draft)).toBe("1 guest");
    expect(guestsLabel({ ...draft, guests: 3 })).toBe("3 guests");
  });
});
