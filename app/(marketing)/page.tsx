import { HomeContent } from "@/components/home/home-content";
import { HomeHero } from "@/components/home/home-hero";
import { HomeHighlights } from "@/components/home/home-highlights";
import { HostCta } from "@/components/home/host-cta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeContent />
      <HomeHighlights />
      <HostCta />
    </>
  );
}
