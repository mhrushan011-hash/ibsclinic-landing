import { GutPage, gutMetadata } from "@/components/gut-page";
import { CHRONIC_CONSTIPATION } from "@/lib/gut-pages/chronic-constipation-treatment";

// DRAFT: noindex until the clinic fills every "[CLINIC TO CONFIRM]" marker and a doctor signs off.
export const metadata = { ...gutMetadata(CHRONIC_CONSTIPATION), robots: { index: false, follow: false } };

export default function ChronicConstipationTreatmentPage() {
  return <GutPage page={CHRONIC_CONSTIPATION} />;
}
