import { ROOM_TYPE_ORDER } from "@/constants/stay";
import type { RoomCategory } from "@/types/hotel";

export function sortRoomCategories(categories: RoomCategory[]): RoomCategory[] {
  return categories
    .filter((category) => ROOM_TYPE_ORDER.includes(category.roomType))
    .sort((a, b) => ROOM_TYPE_ORDER.indexOf(a.roomType) - ROOM_TYPE_ORDER.indexOf(b.roomType));
}
