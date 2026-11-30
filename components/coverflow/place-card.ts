import { BASE_Z_INDEX, MAX_TILT_DEGREES } from "./constants";
import { foldOffset } from "./position-math";
import type { CoverflowTuning } from "./types";

export interface CardPlacementInput {
  index: number;
  position: number;
  count: number;
  width: number;
}

export interface CardPlacement {
  transform: string;
  opacity: number;
  zIndex: number;
}

function offsetFor({ index, position, count }: CardPlacementInput, loop: boolean): number {
  const raw = index - position;
  return loop ? foldOffset(raw, count) : raw;
}

function edgeFade(distance: number, count: number, loop: boolean): number {
  return loop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
}

export function placeCard(input: CardPlacementInput, tuning: CoverflowTuning): CardPlacement {
  const { count, width } = input;
  const offset = offsetFor(input, tuning.loop);
  const distance = Math.abs(offset);
  const ramp = Math.pow(distance, tuning.falloff);
  const tilt = Math.min(tuning.rotate * ramp, MAX_TILT_DEGREES) * Math.sign(offset);
  const pitch = width * (1 + tuning.gap);
  const fade = Math.max(0, 1 - tuning.fade * distance);

  return {
    transform:
      `translateX(calc(-50% + ${offset * pitch}px)) ` +
      `translateZ(${-tuning.depth * width * ramp}px) rotateY(${-tilt}deg)`,
    opacity: fade * edgeFade(distance, count, tuning.loop),
    zIndex: BASE_Z_INDEX - Math.round(distance),
  };
}
