const STAR_SCALE = 2;

export function toStars(rating: number | null): number | null {
  return rating === null ? null : rating / STAR_SCALE;
}

export function formatRating(rating: number | null): string {
  const stars = toStars(rating);
  return stars === null ? "New" : stars.toFixed(2);
}
