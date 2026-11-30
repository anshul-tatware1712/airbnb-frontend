import { describe, expect, it } from "vitest";
import { DEFAULT_TUNING } from "./constants";
import { placeCard } from "./place-card";
import { clampPosition, flickDistance, foldOffset, shortestTarget, wrapIndex } from "./position-math";

describe("position math", () => {
  it("wraps indexes around the ring", () => {
    expect(wrapIndex(-1, 5)).toBe(4);
    expect(wrapIndex(7.4, 5)).toBe(2);
  });

  it("folds a distance into the shorter way round", () => {
    expect(foldOffset(4, 5)).toBe(-1);
    expect(foldOffset(1, 5)).toBe(1);
  });

  it("clamps only when not looping", () => {
    expect(clampPosition(9, 5, false)).toBe(4);
    expect(clampPosition(9, 5, true)).toBe(9);
  });

  it("targets the nearest copy of an index", () => {
    expect(shortestTarget(0, 4, 5)).toBe(5);
    expect(shortestTarget(3, 0, 5)).toBe(-2);
  });

  it("caps a flick at two cards", () => {
    expect(flickDistance(100)).toBe(2);
    expect(flickDistance(-100)).toBe(-2);
  });
});

describe("placeCard", () => {
  const input = { count: 7, width: 200 };

  it("keeps the centre card flat, opaque and on top", () => {
    const card = placeCard({ ...input, index: 2, position: 2 }, DEFAULT_TUNING);
    expect(card.transform).toContain("rotateY(0deg)");
    expect(card.opacity).toBe(1);
    expect(card.zIndex).toBe(100);
  });

  it("tilts neighbours opposite ways and fades them", () => {
    const right = placeCard({ ...input, index: 3, position: 2 }, DEFAULT_TUNING);
    const left = placeCard({ ...input, index: 1, position: 2 }, DEFAULT_TUNING);
    expect(right.transform).toContain("rotateY(-44deg)");
    expect(left.transform).toContain("rotateY(44deg)");
    expect(right.opacity).toBeCloseTo(0.9);
  });

  it("hides the card sitting exactly half a turn away when looping", () => {
    const card = placeCard({ count: 4, width: 200, index: 2, position: 0 }, DEFAULT_TUNING);
    expect(card.opacity).toBe(0);
  });
});
