import { SITE_DESCRIPTION } from "@/constants/site";
import { HeroCarousel } from "./hero-carousel";

export function HomeHero() {
  return (
    <section className="overflow-hidden px-4 pt-12 text-center sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Find your next stay</h1>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{SITE_DESCRIPTION}</p>
      <HeroCarousel />
    </section>
  );
}
