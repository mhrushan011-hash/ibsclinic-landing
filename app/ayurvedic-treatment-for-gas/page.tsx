import { GutPage, gutMetadata } from "@/components/gut-page";
import { AYURVEDIC_GAS } from "@/lib/gut-pages/ayurvedic-treatment-for-gas";

export const metadata = gutMetadata(AYURVEDIC_GAS);

export default function AyurvedicTreatmentForGasPage() {
  return <GutPage page={AYURVEDIC_GAS} />;
}
