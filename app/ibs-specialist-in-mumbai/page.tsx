import { GutPage, gutMetadata } from "@/components/gut-page";
import { IBS_MUMBAI } from "@/lib/gut-pages/ibs-specialist-in-mumbai";

export const metadata = gutMetadata(IBS_MUMBAI);

export default function IbsSpecialistInMumbaiPage() {
  return <GutPage page={IBS_MUMBAI} />;
}
