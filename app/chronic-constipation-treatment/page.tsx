import { GutPage, gutMetadata } from "@/components/gut-page";
import { CHRONIC_CONSTIPATION } from "@/lib/gut-pages/chronic-constipation-treatment";

export const metadata = gutMetadata(CHRONIC_CONSTIPATION);

export default function ChronicConstipationTreatmentPage() {
  return <GutPage page={CHRONIC_CONSTIPATION} />;
}
