"use client";

import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { HotelDetailsLoader } from "./hotel-details-loader";

interface HotelDetailModalProps {
  id: number;
}

export function HotelDetailModal({ id }: HotelDetailModalProps) {
  const router = useRouter();

  return (
    <Dialog open onOpenChange={(open) => !open && router.back()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto p-6 sm:max-w-5xl">
        <DialogTitle className="sr-only">Stay details</DialogTitle>
        <DialogDescription className="sr-only">Photos, description, amenities and booking</DialogDescription>
        <HotelDetailsLoader id={id} />
      </DialogContent>
    </Dialog>
  );
}
