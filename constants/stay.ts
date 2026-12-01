import type { RoomType } from "@/types/hotel";

export const DEFAULT_MAX_GUESTS = 4;

export const ROOM_TYPE_INFO: Record<RoomType, { label: string; blurb: string }> = {
  SINGLE: { label: "Single", blurb: "Cosy room for a solo traveller" },
  DOUBLE: { label: "Double", blurb: "Comfortable room for two" },
  FAMILY: { label: "Family", blurb: "Extra space for the whole family" },
  DELUXE: { label: "Deluxe", blurb: "Upgraded room with premium comforts" },
  SUITE: { label: "Suite", blurb: "Spacious suite with a separate living area" },
};

export const ROOM_TYPE_ORDER: RoomType[] = ["SINGLE", "DOUBLE", "FAMILY", "DELUXE", "SUITE"];
