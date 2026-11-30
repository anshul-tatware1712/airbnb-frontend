import {
  BuildingIcon,
  CarIcon,
  CookingPotIcon,
  SnowflakeIcon,
  TvIcon,
  WashingMachineIcon,
  WavesIcon,
  WifiIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const AMENITY_ICONS: Readonly<Record<string, LucideIcon>> = {
  Wifi: WifiIcon,
  Kitchen: CookingPotIcon,
  "Air conditioning": SnowflakeIcon,
  Pool: WavesIcon,
  "Free parking on premises": CarIcon,
  Washer: WashingMachineIcon,
  TV: TvIcon,
  Elevator: BuildingIcon,
};

export const AMENITY_LABELS: Readonly<Record<string, string>> = {
  "Free parking on premises": "Free parking",
};
