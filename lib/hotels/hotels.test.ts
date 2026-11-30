import { describe, expect, it } from "vitest";
import { currencyForCountry } from "@/lib/format/currency";
import { filtersToParams, parseFilters, searchUrl } from "./filters-url";
import { toHotelCard } from "./mappers";
import { toSearchParams } from "./query";

describe("toHotelCard", () => {
  it("parses decimal strings and derives the currency from the country", () => {
    const card = toHotelCard({
      id: 7,
      name: "Casa",
      address: "Rua 1",
      city: "Porto",
      country: "Portugal",
      imageUrl: "https://img.test/a.jpg",
      description: null,
      price: "120.00",
      rating: "9.6",
      latitude: null,
      longitude: null,
    });
    expect(card).toMatchObject({ id: 7, price: 120, rating: 9.6, currency: "EUR" });
  });

  it("keeps missing price and rating as null", () => {
    const card = toHotelCard({ id: 1, name: "n", address: "a", city: "c", country: "Brazil" } as never);
    expect(card.price).toBeNull();
    expect(card.rating).toBeNull();
  });
});

describe("currencyForCountry", () => {
  it("understands country names from the hotel data", () => {
    expect(currencyForCountry("Hong Kong")).toBe("HKD");
    expect(currencyForCountry("United States")).toBe("USD");
  });
});

describe("toSearchParams", () => {
  it("maps the star filter onto the 0-10 database rating", () => {
    const params = toSearchParams({ country: "Spain", minStars: 4.5, maxPrice: 90, amenities: ["Wifi", "Pool"] });
    expect(params).toEqual({ country: "Spain", minRating: 9, maxPrice: 90, amenities: "Wifi,Pool" });
  });

  it("omits empty filters", () => {
    expect(toSearchParams({ minStars: 0, amenities: [], maxPrice: null, limit: 12 })).toEqual({ limit: 12 });
  });
});

describe("filter URL helpers", () => {
  it("round-trips filters through the query string", () => {
    const filters = { minStars: 4.5, maxPrice: 200, amenities: ["Wifi", "Kitchen"], sort: "price-asc" as const };
    const params = filtersToParams(filters);
    expect(parseFilters(params)).toEqual(filters);
  });

  it("falls back to defaults for junk input", () => {
    const params = new URLSearchParams("stars=abc&sort=hax&maxPrice=-3");
    expect(parseFilters(params)).toEqual({ minStars: 0, maxPrice: null, amenities: [], sort: "rating" });
  });

  it("builds search links with country, filters and page", () => {
    const filters = { minStars: 4, maxPrice: null, amenities: ["Wifi"], sort: "rating" as const };
    expect(searchUrl("Spain", filters, 3)).toBe("/search?stars=4&amenities=Wifi&country=Spain&page=3");
    expect(searchUrl(null, { ...filters, minStars: 0, amenities: [] })).toBe("/search");
  });
});
