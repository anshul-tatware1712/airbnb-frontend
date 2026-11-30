import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/legal-document";
import { PRIVACY } from "@/constants/legal/privacy";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
  alternates: { canonical: ROUTES.privacy },
};

export default function PrivacyPage() {
  return <LegalDocument document={PRIVACY} />;
}
