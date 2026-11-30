export type HotelSort = "rating" | "price-asc" | "price-desc";

export interface RawHotel {
  id: number;
  name: string;
  address: string;
  city: string;
  country: string;
  imageUrl: string | null;
  description: string | null;
  price: string | null;
  rating: string | null;
  latitude: string | null;
  longitude: string | null;
}

export interface HotelCardData {
  id: number;
  name: string;
  city: string;
  country: string;
  imageUrl: string | null;
  price: number | null;
  rating: number | null;
  currency: string;
}

export interface HotelFilters {
  minStars: number;
  amenities: string[];
  maxPrice: number | null;
  sort: HotelSort;
}

export interface HotelQuery extends Partial<HotelFilters> {
  country?: string | null;
  limit?: number;
  offset?: number;
}
