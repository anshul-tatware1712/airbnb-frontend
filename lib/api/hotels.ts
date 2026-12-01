import { api } from "@/lib/api/http-client";
import { toHotelDetail } from "@/lib/hotels/detail";
import { toHotelCard } from "@/lib/hotels/mappers";
import { toSearchParams } from "@/lib/hotels/query";
import { sortRoomCategories } from "@/lib/hotels/room-categories";
import type {
  HotelCardData,
  HotelDetail,
  HotelReview,
  HotelQuery,
  RawHotel,
  RawHotelDetail,
  RoomCategory,
} from "@/types/hotel";

export async function searchHotels(query: HotelQuery): Promise<HotelCardData[]> {
  const raw = await api.get<RawHotel[]>("/hotel/api/v1/hotel/search", { params: toSearchParams(query) });
  return raw.map(toHotelCard);
}

export async function fetchHotel(id: number): Promise<HotelDetail | null> {
  const raw = await api.get<RawHotelDetail | null>(`/hotel/api/v1/hotel/${id}`);
  return raw ? toHotelDetail(raw) : null;
}

export async function fetchRoomCategories(hotelId: number): Promise<RoomCategory[]> {
  const raw = await api.get<RoomCategory[]>(`/hotel/api/v1/room-category/hotel/${hotelId}`);
  return sortRoomCategories(raw);
}

export function fetchHotelReviews(hotelId: number, limit: number, offset: number): Promise<HotelReview[]> {
  return api.get<HotelReview[]>(`/hotel/api/v1/hotel/${hotelId}/reviews`, { params: { limit, offset } });
}
