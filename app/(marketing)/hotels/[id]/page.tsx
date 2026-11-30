import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/hotel/detail/detail-skeleton";
import { HotelDetailsLoader } from "@/components/hotel/detail/hotel-details-loader";
import { parseHotelId } from "@/lib/hotels/hotel-id";
import { fetchHotelForMetadata } from "@/lib/hotels/server";

export async function generateMetadata({ params }: PageProps<"/hotels/[id]">): Promise<Metadata> {
  const id = parseHotelId((await params).id);
  const hotel = id ? await fetchHotelForMetadata(id) : null;
  if (!hotel) return { title: "Stay not found", robots: { index: false } };

  const description = hotel.description?.slice(0, 160) ?? `${hotel.name} in ${hotel.city}, ${hotel.country}`;
  return {
    title: `${hotel.name} in ${hotel.city}`,
    description,
    alternates: { canonical: `/hotels/${hotel.id}` },
    openGraph: { title: hotel.name, description, images: hotel.imageUrl ? [hotel.imageUrl] : [] },
  };
}

async function HotelContent({ params }: Pick<PageProps<"/hotels/[id]">, "params">) {
  const id = parseHotelId((await params).id);
  if (!id) notFound();
  return <HotelDetailsLoader id={id} />;
}

export default function HotelPage(props: PageProps<"/hotels/[id]">) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Suspense fallback={<DetailSkeleton />}>
        <HotelContent params={props.params} />
      </Suspense>
    </div>
  );
}
