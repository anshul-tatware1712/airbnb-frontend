import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/legal-document";
import { TERMS } from "@/constants/legal/terms";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: TERMS.title,
  description: TERMS.description,
  alternates: { canonical: ROUTES.terms },
};

export default function TermsPage() {
  return <LegalDocument document={TERMS} />;
}
