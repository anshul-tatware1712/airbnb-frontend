import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/search-results";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Search stays",
  description: "Browse stays by destination, rating, price and amenities.",
  alternates: { canonical: ROUTES.search },
};

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
