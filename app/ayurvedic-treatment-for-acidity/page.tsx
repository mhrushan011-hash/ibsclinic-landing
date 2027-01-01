import { GutPage, gutMetadata } from "@/components/gut-page";
import { AYURVEDIC_ACIDITY } from "@/lib/gut-pages/ayurvedic-treatment-for-acidity";

// DRAFT: noindex and out of the sitemap until the clinic confirms it treats acidity and gastritis.
export const metadata = { ...gutMetadata(AYURVEDIC_ACIDITY), robots: { index: false, follow: false } };

export default function AyurvedicTreatmentForAcidityPage() {
  return <GutPage page={AYURVEDIC_ACIDITY} />;
}
