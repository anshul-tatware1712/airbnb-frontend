import { FLICK_GAIN, MAX_FLICK_CARDS } from "./constants";

export function wrapIndex(position: number, count: number): number {
  return ((Math.round(position) % count) + count) % count;
}

export function clampPosition(position: number, count: number, loop: boolean): number {
  return loop ? position : Math.max(0, Math.min(count - 1, position));
}

export function shortestTarget(index: number, current: number, count: number): number {
  return index + Math.round((current - index) / count) * count;
}

export function foldOffset(offset: number, count: number): number {
  const wrapped = ((offset % count) + count) % count;
  return wrapped > count / 2 ? wrapped - count : wrapped;
}

export function flickDistance(velocity: number): number {
  return Math.max(-MAX_FLICK_CARDS, Math.min(MAX_FLICK_CARDS, velocity * FLICK_GAIN));
}
