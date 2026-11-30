import { describe, expect, it } from "vitest";
import { nightsBetween, toIsoDate } from "./dates";
import { formatRating, toStars } from "./rating";

describe("rating", () => {
  it("converts the 0-10 stored rating to a 5 star scale", () => {
    expect(toStars(8.9)).toBe(4.45);
    expect(formatRating(9.6)).toBe("4.80");
  });

  it("labels unrated listings as new", () => {
    expect(toStars(null)).toBeNull();
    expect(formatRating(null)).toBe("New");
  });
});

describe("dates", () => {
  it("counts nights across a month boundary", () => {
    expect(nightsBetween("2026-12-30", "2027-01-02")).toBe(3);
  });

  it("formats a date as an ISO day", () => {
    expect(toIsoDate(new Date(2026, 11, 24))).toBe("2026-12-24");
  });
});
