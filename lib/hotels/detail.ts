import type { HotelDetail, RawHotelDetail } from "@/types/hotel";
import { DEFAULT_MAX_GUESTS } from "@/constants/stay";
import { toHotelCard, toNumber } from "./mappers";

export function toHotelDetail(raw: RawHotelDetail): HotelDetail {
  return {
    ...toHotelCard(raw),
    address: raw.address,
    description: raw.description,
    latitude: toNumber(raw.latitude),
    longitude: toNumber(raw.longitude),
    amenities: raw.amenities ?? [],
    cleaningFee: toNumber(raw.cleaningFee) ?? 0,
    extraPersonFee: toNumber(raw.extraPersonFee) ?? 0,
    guestsIncluded: raw.guestsIncluded ?? 1,
    maxGuests: raw.maxGuests ?? DEFAULT_MAX_GUESTS,
  };
}
