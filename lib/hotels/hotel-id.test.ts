import { describe, expect, it } from "vitest";
import { parseHotelId } from "./hotel-id";

describe("parseHotelId", () => {
  it("accepts positive integers", () => {
    expect(parseHotelId("5517")).toBe(5517);
  });

  it("rejects anything else", () => {
    expect(parseHotelId("abc")).toBeNull();
    expect(parseHotelId("12abc")).toBeNull();
    expect(parseHotelId("-4")).toBeNull();
    expect(parseHotelId("0")).toBeNull();
    expect(parseHotelId("1.5")).toBeNull();
  });
});
