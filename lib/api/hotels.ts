import { api } from "@/lib/api/http-client";
import { toHotelCard } from "@/lib/hotels/mappers";
import { toSearchParams } from "@/lib/hotels/query";
import type { HotelCardData, HotelQuery, RawHotel } from "@/types/hotel";

export async function searchHotels(query: HotelQuery): Promise<HotelCardData[]> {
  const raw = await api.get<RawHotel[]>("/hotel/api/v1/hotel/search", { params: toSearchParams(query) });
  return raw.map(toHotelCard);
}
