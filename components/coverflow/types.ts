export interface CoverflowMeta {
  label: string;
  value: string;
}

export interface CoverflowSlide {
  id: string;
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
  meta?: CoverflowMeta[];
}

export interface CoverflowTuning {
  rotate: number;
  depth: number;
  perspective: number;
  falloff: number;
  fade: number;
  gap: number;
  loop: boolean;
}
