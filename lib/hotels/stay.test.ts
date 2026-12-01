import { describe, expect, it } from "vitest";
import { toHotelDetail } from "./detail";
import { osmEmbedUrl, quoteStay } from "./stay";

const pricing = { nightlyPrice: 100, guests: 2, guestsIncluded: 2, extraPersonFee: 15, cleaningFee: 30 };

describe("quoteStay", () => {
  it("adds the cleaning fee to nights times the nightly price", () => {
    expect(quoteStay(pricing, "2026-12-24", "2026-12-27")).toEqual({
      nights: 3,
      roomTotal: 300,
      extraGuests: 0,
      extraGuestsTotal: 0,
      cleaningFee: 30,
      total: 330,
    });
  });

  it("charges the extra person fee per night only beyond the included guests", () => {
    const quote = quoteStay({ ...pricing, guests: 4 }, "2026-12-24", "2026-12-26");
    expect(quote).toMatchObject({ extraGuests: 2, extraGuestsTotal: 60, total: 290 });
  });

  it("returns null until a full valid range and pricing exist", () => {
    expect(quoteStay(pricing, "2026-12-24", null)).toBeNull();
    expect(quoteStay(null, "2026-12-24", "2026-12-26")).toBeNull();
    expect(quoteStay(pricing, "2026-12-26", "2026-12-26")).toBeNull();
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
