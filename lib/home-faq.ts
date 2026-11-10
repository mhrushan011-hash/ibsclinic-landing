import type { FaqItem } from "@/lib/structured-data";

/**
 * Homepage FAQ — rendered as the accordion in components/home-page.tsx AND as
 * FAQPage JSON-LD by the server wrapper app/page.tsx. Kept outside the client
 * component so the server page can read the data.
 *
 * 2026-11-10: merged Kamal K Khajuria's reviewed FAQ (scope, Ayurveda + modern
 * gut science, normal reports, PCOS/thyroid, referrals, follow-up).
 */
export const HOME_FAQ: ReadonlyArray<FaqItem> = [
  {
    q: "Is IBS curable?",
    a: "There's no overnight cure for IBS, but most patients reach durable, symptom-free living through a personalised plan. Our 90-day programme is designed exactly around that.",
  },
  {
    q: "Do you treat only IBS patients?",
    a: "Our primary focus is IBS and chronic digestive complaints, including constipation, diarrhoea, bloating, gas, urgency and incomplete evacuation. Other associated health concerns are considered where relevant to digestive care.",
  },
  {
    q: "Do you offer only Ayurvedic treatment?",
    a: "No. We combine traditional Ayurvedic principles with modern understanding of gut health, nutrition, lifestyle and relevant clinical findings. Plans are tailored to your IBS subtype (IBS-D, IBS-C, IBS-M), supported by modern testing where useful, and tracked weekly.",
  },
  {
    q: "Can you help if I have normal test reports but still experience digestive symptoms?",
    a: "Normal reports do not necessarily explain every functional digestive symptom. The doctor will review your history and available investigations to determine what further assessment may be appropriate.",
  },
  {
    q: "Can I consult you if I have PCOS or hypothyroidism along with digestive problems?",
    a: "Yes. We can assess the digestive concerns and coordinate with your existing treating doctor or dietitian where appropriate. PCOS and thyroid treatment should continue under the care of the relevant qualified professional.",
  },
  {
    q: "Can dietitians or doctors refer difficult digestive cases?",
    a: "Yes. We welcome professional discussions and appropriate co-management arrangements, with patient consent and clear clinical responsibilities. See our professional collaboration page.",
  },
  {
    q: "How long does it take to feel better?",
    a: "Most patients feel meaningful change in 4–8 weeks and 80–90% symptom reduction by ~90 days. Some take longer — we plan for your case, not an average.",
  },
  {
    q: "Do I need to visit Mumbai?",
    a: "No. Online consultations are available across India: patients in Delhi, Bangalore, Hyderabad, Pune, Kolkata, Chennai, Ahmedabad, Kerala, Lucknow, Jaipur, Indore, Nagpur and Chandigarh consult by video or phone, and medicines reach you wherever you are in India. In-clinic consultations are also available in Mumbai.",
  },
  {
    q: "Will I receive follow-up support?",
    a: "Yes. Regular follow-ups are part of our care process to review progress and address concerns.",
  },
  {
    q: "What does it cost?",
    a: "The free evaluation has zero cost. Treatment cost depends on your plan duration and shipping. Your doctor will discuss this transparently before you commit.",
  },
  {
    q: "What happens during the free 15-minute evaluation?",
    a: "A senior doctor reviews your symptoms, history, and prior treatments. You'll leave the call with a clear opinion on whether IBS Clinic is right for you — no pressure to enrol.",
  },
  {
    q: "Is my data private?",
    a: "Yes. Your details are seen only by our medical team. We comply with India's DPDP Act 2023 — see our Privacy Policy.",
  },
];
