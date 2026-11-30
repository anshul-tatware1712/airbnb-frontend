import { describe, expect, it } from "vitest";
import { toHotelDetail } from "./detail";
import { osmEmbedUrl, quoteStay } from "./stay";

describe("quoteStay", () => {
  it("multiplies nights by the nightly price", () => {
    expect(quoteStay(120, "2026-12-24", "2026-12-27")).toEqual({ nights: 3, total: 360 });
  });

  it("returns null until a full valid range and a price exist", () => {
    expect(quoteStay(120, "2026-12-24", null)).toBeNull();
    expect(quoteStay(null, "2026-12-24", "2026-12-26")).toBeNull();
    expect(quoteStay(120, "2026-12-26", "2026-12-26")).toBeNull();
  });
});

describe("osmEmbedUrl", () => {
  it("builds a marker embed around the coordinates", () => {
    const url = osmEmbedUrl(41.3, -8.7);
    expect(url).toContain("marker=41.3,-8.7");
    expect(url).toContain("bbox=-8.71,41.29,-8.69,41.31");
  });
});

describe("toHotelDetail", () => {
  it("parses coordinates and keeps the amenity list", () => {
    const detail = toHotelDetail({
      id: 5,
      name: "Casa",
      address: "Rua 1",
      city: "Porto",
      country: "Portugal",
      imageUrl: null,
      description: "Nice",
      price: "80.00",
      rating: "9.0",
      latitude: "41.1",
      longitude: "-8.6",
      amenities: ["Wifi", "Kitchen"],
    });
    expect(detail).toMatchObject({ latitude: 41.1, longitude: -8.6, amenities: ["Wifi", "Kitchen"], currency: "EUR" });
  });

  it("defaults amenities to an empty list", () => {
    const detail = toHotelDetail({ id: 1, name: "n", address: "a", city: "c", country: "Spain" } as never);
    expect(detail.amenities).toEqual([]);
  });
});
