import { osmEmbedUrl } from "@/lib/hotels/stay";
import type { HotelDetail } from "@/types/hotel";

interface DetailMapProps {
  hotel: HotelDetail;
}

export function DetailMap({ hotel }: DetailMapProps) {
  const { latitude, longitude } = hotel;
  if (latitude === null || longitude === null) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Where you will be</h2>
      <p className="text-sm text-muted-foreground">{hotel.address}</p>
      <iframe
        title={`Map of ${hotel.name}`}
        src={osmEmbedUrl(latitude, longitude)}
        loading="lazy"
        className="h-64 w-full rounded-xl border"
      />
    </section>
  );
}
