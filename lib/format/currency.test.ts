import { describe, expect, it } from "vitest";
import { currencyForCountry, formatPrice } from "./currency";

describe("currencyForCountry", () => {
  it("maps dataset country codes to their currency", () => {
    expect(currencyForCountry("PT")).toBe("EUR");
    expect(currencyForCountry("hk")).toBe("HKD");
    expect(currencyForCountry("BR")).toBe("BRL");
  });

  it("falls back to USD for unknown countries", () => {
    expect(currencyForCountry("ZZ")).toBe("USD");
  });
});

describe("formatPrice", () => {
  it("formats whole amounts without decimals by default", () => {
    expect(formatPrice(80, "EUR")).toBe("€80");
  });

  it("supports fraction digits for totals", () => {
    expect(formatPrice(80.5, "USD", { fractionDigits: 2 })).toBe("$80.50");
  });
});
