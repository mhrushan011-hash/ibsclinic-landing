/**
 * Copy for /professional-collaboration/, supplied and reviewed by Kamal K Khajuria
 * (2026-11-10). Kept here so the page component stays small.
 */

export interface TitledText {
  readonly title: string;
  readonly body: string;
}

export const COLLAB_INTRO: ReadonlyArray<string> = [
  "Are you a dietitian, nutritionist or doctor managing patients who experience persistent digestive problems alongside PCOS, hypothyroidism, weight-management challenges or other health conditions?",
  "Do some of your patients continue to experience bloating, gas, constipation, loose motions, incomplete evacuation or food-related discomfort despite following your treatment or dietary recommendations?",
  "Sometimes, these patients may need additional attention to their digestive health. IBS Clinic offers collaborative gut-health support to complement the care you are already providing.",
];

export const COLLAB_PRINCIPLES_INTRO =
  "We understand that you have invested time and effort in building a relationship with your patients. We respect that relationship and want to strengthen it, not interfere with it. Our collaboration model is built on a few simple principles:";

export const COLLAB_PRINCIPLES: ReadonlyArray<TitledText> = [
  {
    title: "Your patient remains your patient.",
    body: "We do not intend to take over your patient or replace your professional relationship.",
  },
  {
    title: "Your existing treatment plan remains respected.",
    body: "We do not independently interfere with your prescribed medicines, treatment or dietary recommendations.",
  },
  {
    title: "We provide additional gut-health support.",
    body: "Our focus is on understanding and addressing the patient's digestive concerns.",
  },
  {
    title: "We believe in coordination, not competition.",
    body: "Where recommendations overlap, we discuss relevant changes with you, with the patient's consent.",
  },
  {
    title: "We work towards a common goal.",
    body: "Better digestive health can support your patient's overall care and progress.",
  },
];

export const COLLAB_SUPPORT_INTRO =
  "Depending on the patient's symptoms and clinical requirements, our team can provide additional assessment and guidance related to:";

export const COLLAB_SUPPORT: ReadonlyArray<string> = [
  "IBS and chronic digestive complaints.",
  "Persistent bloating, gas and abdominal discomfort.",
  "Constipation, diarrhoea and incomplete evacuation.",
  "Brain–gut interaction and gut motility.",
  "Gastrocolic reflex-related symptoms.",
  "SIBO assessment when clinically indicated.",
  "Pelvic floor-related evacuation difficulties.",
  "Digestive concerns associated with PCOS and hypothyroidism.",
  "Gut-health challenges affecting dietary adherence and weight-management efforts.",
];

export const COLLAB_STEPS: ReadonlyArray<TitledText> = [
  {
    title: "Identify the need",
    body: "You identify a patient whose digestive concerns may require additional attention.",
  },
  {
    title: "Share the case",
    body: "With the patient's consent, share relevant medical history, current treatment details and available investigation reports with our team.",
  },
  {
    title: "Clinical review",
    body: "Our clinical team reviews the patient's digestive history and determines the appropriate next steps.",
  },
  {
    title: "Additional gut-health support",
    body: "We provide relevant digestive-health assessment and recommendations intended to complement your existing care plan. We do not independently change your established treatment or diet plan.",
  },
  {
    title: "Coordination and follow-up",
    body: "Where the patient agrees, we keep you informed about relevant progress and coordinate recommendations that may affect the overall care plan.",
  },
];

export const COLLAB_WHO: ReadonlyArray<string> = [
  "Clinical dietitians and nutritionists.",
  "PCOS and women's health practitioners.",
  "Thyroid and metabolic health practitioners.",
  "Weight-management professionals.",
  "Gastroenterologists.",
  "General physicians and other treating doctors.",
  "Healthcare professionals managing patients with chronic digestive complaints.",
];

export const COLLAB_CLOSING: ReadonlyArray<string> = [
  "You have already built a relationship with your patient. We value that trust.",
  "We are not here to replace your role, take over your patients or compete with your services. We are here to provide an additional layer of specialised gut-health support when needed, while respecting your expertise and the care you already provide.",
];

export const COLLAB_EQUATION =
  "Your Expertise + Our Gut-Health Support = More Comprehensive Patient Care.";

export const COLLAB_TAGLINE =
  "Your Patient. Your Treatment Plan. Our Additional Gut-Health Support.";

export const COLLAB_CONSENT_NOTE =
  "All case discussions and coordination are subject to patient consent, confidentiality and the professional responsibilities of everyone involved.";
