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
  reviewCount?: number | null;
  latitude: string | null;
  longitude: string | null;
}

export interface RawHotelDetail extends RawHotel {
  amenities?: string[];
  cleaningFee?: string | null;
  extraPersonFee?: string | null;
  guestsIncluded?: number | null;
  maxGuests?: number | null;
}

export interface HotelCardData {
  id: number;
  name: string;
  city: string;
  country: string;
  imageUrl: string | null;
  price: number | null;
  rating: number | null;
  reviewCount: number;
  currency: string;
}

export interface HotelReview {
  id: number;
  reviewerName: string;
  comment: string;
  reviewedAt: string;
}

export interface HotelDetail extends HotelCardData {
  address: string;
  description: string | null;
  latitude: number | null;
  longitude: number | null;
  amenities: string[];
  cleaningFee: number;
  extraPersonFee: number;
  guestsIncluded: number;
  maxGuests: number;
}

export type RoomType = "SINGLE" | "DOUBLE" | "FAMILY" | "DELUXE" | "SUITE";

export interface RoomCategory {
  id: number;
  roomType: RoomType;
  price: number;
  roomCount: number;
}

export interface HotelFilters {
  amenities: string[];
  maxPrice: number | null;
  sort: HotelSort;
}

export interface HotelQuery extends Partial<HotelFilters> {
  country?: string | null;
  limit?: number;
  offset?: number;
}
