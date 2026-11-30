export interface Market {
  city: string;
  country: string;
}

export const MARKETS: readonly Market[] = [
  { city: "Istanbul", country: "Turkey" },
  { city: "Montreal", country: "Canada" },
  { city: "Barcelona", country: "Spain" },
  { city: "Hong Kong", country: "Hong Kong" },
  { city: "Sydney", country: "Australia" },
  { city: "New York", country: "United States" },
  { city: "Rio De Janeiro", country: "Brazil" },
  { city: "Porto", country: "Portugal" },
  { city: "Oahu", country: "United States" },
  { city: "Maui", country: "United States" },
  { city: "The Big Island", country: "United States" },
  { city: "Kauai", country: "United States" },
];

export const MAX_GUESTS = 16;
