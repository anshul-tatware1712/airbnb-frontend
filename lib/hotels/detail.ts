import type { HotelDetail, RawHotelDetail } from "@/types/hotel";
import { toHotelCard, toNumber } from "./mappers";

export function toHotelDetail(raw: RawHotelDetail): HotelDetail {
  return {
    ...toHotelCard(raw),
    address: raw.address,
    description: raw.description,
    latitude: toNumber(raw.latitude),
    longitude: toNumber(raw.longitude),
    amenities: raw.amenities ?? [],
  };
}
