import { Suspense } from "react";
import { HotelDetailModal } from "@/components/hotel/detail/hotel-detail-modal";
import { parseHotelId } from "@/lib/hotels/hotel-id";

async function ModalContent({ params }: Pick<PageProps<"/hotels/[id]">, "params">) {
  const id = parseHotelId((await params).id);
  return id ? <HotelDetailModal id={id} /> : null;
}

export default function HotelModalPage(props: PageProps<"/hotels/[id]">) {
  return (
    <Suspense fallback={null}>
      <ModalContent params={props.params} />
    </Suspense>
  );
}
