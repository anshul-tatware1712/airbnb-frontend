import { publicEnv } from "@/lib/env/public-env";
import { toHotelDetail } from "@/lib/hotels/detail";
import type { HotelDetail, RawHotelDetail } from "@/types/hotel";

const REVALIDATE_SECONDS = 300;

export async function fetchHotelForMetadata(id: number): Promise<HotelDetail | null> {
  try {
    const response = await fetch(`${publicEnv.NEXT_PUBLIC_GATEWAY_URL}/hotel/api/v1/hotel/${id}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { data: RawHotelDetail | null };
    return body.data ? toHotelDetail(body.data) : null;
  } catch {
    return null;
  }
}
