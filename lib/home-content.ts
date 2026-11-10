/**
 * Homepage copy supplied and reviewed by Kamal K Khajuria (2026-11-10).
 * Presentational data only; the section components live in
 * components/home-extra-sections.tsx.
 */

export interface FactorCard {
  readonly title: string;
  readonly body: string;
  /** Optional deeper page for the factor. */
  readonly href?: string;
  readonly linkLabel?: string;
}

export const HERO_FOUNDED_LINE =
  "Founded in 2008, IBS Clinic combines traditional Ayurvedic principles with modern gut science, including the brain–gut axis, gut motility, the gastrocolic reflex, SIBO and pelvic floor function. In-clinic consultations in Mumbai. Online consultations across India.";

export const SYMPTOMS_LEAD =
  "Tired of living with digestive problems that never seem to fully go away? Your gut needs more than temporary symptom relief. Maybe you get bloating after simple food, rush to the toilet after meals, alternate between constipation and loose motions, or find that medicines give only temporary relief and your list of safe foods keeps getting shorter.";

export const GUT_FACTORS_INTRO =
  "Digestive health involves several interconnected systems. That is why we consider more than just the symptoms you experience.";

export const IBS_TYPES_NOTE =
  "IBS is not the same for everyone. Depending on the predominant bowel pattern, it is commonly classified as IBS-C (constipation-predominant), IBS-D (diarrhoea-predominant) and IBS-M (mixed). However, not every person with chronic digestive symptoms has IBS. Other digestive, metabolic or evacuation-related conditions may need to be considered.";

export const GUT_FACTORS: ReadonlyArray<FactorCard> = [
  {
    title: "Brain–gut axis",
    body: "The brain and digestive system communicate continuously. Stress, anxiety, sleep disturbances and changes in gut sensitivity can influence abdominal pain, bloating, urgency and bowel movements.",
  },
  {
    title: "Gut motility and the gastrocolic reflex",
    body: "Eating naturally stimulates bowel activity. In some individuals, an exaggerated response after meals may contribute to repeated urges and post-meal urgency.",
    href: "/gastrocolic-reflex-dysfunction/",
    linkLabel: "Read about the gastrocolic reflex",
  },
  {
    title: "SIBO: small intestinal bacterial overgrowth",
    body: "SIBO may contribute to excessive gas, bloating and altered bowel habits in some individuals. Appropriate assessment helps determine whether further investigation is needed.",
  },
  {
    title: "Pelvic floor muscle dysfunction",
    body: "Sometimes constipation is not caused by hard stools. Difficulty coordinating and relaxing the pelvic floor muscles during evacuation can cause straining, incomplete evacuation and prolonged toilet sitting.",
    href: "/pelvic-floor-dysfunction/",
    linkLabel: "Read about pelvic floor dysfunction",
  },
  {
    title: "Nutrition and food tolerance",
    body: "Food tolerance, dietary patterns, fibre intake, meal timing and lifestyle can influence digestive symptoms. Unnecessary food restrictions are not the answer for everyone.",
    href: "/ibs-diet/",
    linkLabel: "Read about IBS and diet",
  },
  {
    title: "Ayurveda and traditional digestive health",
    body: "Ayurvedic principles such as Agni, Ama, Vata, Pitta and Kapha offer traditional ways of understanding digestion and individual differences. We consider these alongside modern gut-health knowledge, not as substitutes for medical diagnoses.",
    href: "/blogs/ibs-ayurvedic-treatment/",
    linkLabel: "Read about Ayurvedic treatment",
  },
];

export const METABOLIC_INTRO =
  "Gut health is connected to overall health. Many people with persistent digestive problems also have other health concerns that can influence their dietary needs and overall management.";

export const METABOLIC_CARDS: ReadonlyArray<FactorCard> = [
  {
    title: "PCOS and digestive health",
    body: "Women with PCOS may also experience bloating, constipation, irregular bowel habits and challenges with dietary management. Gut symptoms should be assessed individually rather than automatically attributed to PCOS.",
  },
  {
    title: "Hypothyroidism and constipation",
    body: "An underactive thyroid can contribute to slower bowel movements and constipation. Thyroid status, medication and other possible digestive factors may need to be reviewed.",
  },
  {
    title: "Weight management challenges",
    body: "People struggling with weight management may also experience bloating, constipation, food intolerance concerns or difficulty following restrictive diets. Digestive health and nutritional requirements deserve attention together.",
  },
];

export const METABOLIC_NOTE =
  "Our focus is to understand the digestive component while recognising that PCOS, thyroid disorders and weight-related conditions require appropriate management by qualified healthcare professionals.";

export const PROFESSIONALS_EYEBROW = "For dietitians, nutritionists and healthcare professionals";
export const PROFESSIONALS_TITLE = "Your patient has digestive problems that need a closer look?";
export const PROFESSIONALS_BODY =
  "Not every patient with bloating, constipation, diarrhoea or food intolerance improves through dietary changes alone. Some patients may have additional contributing factors involving gut motility, brain–gut interaction, SIBO, pelvic floor function or other digestive conditions. IBS Clinic welcomes professional collaboration and co-management with dietitians, nutritionists, doctors and other healthcare professionals.";

export const FOUNDER_NOTE =
  "IBS Clinic was founded in 2008 with the aim of helping people experiencing persistent digestive problems. Through personal experience and years of working with people facing chronic gut complaints, Kamal K. Khajuria developed a special interest in understanding different bowel patterns and the relationship between digestive health, food and lifestyle. Today, IBS Clinic brings together traditional Ayurvedic principles, naturopathy and modern understanding of digestive health.";

export const HOME_DISCLAIMER =
  "Website information is for educational purposes and does not replace professional medical advice, diagnosis or treatment. Persistent or concerning symptoms, including blood in stool, unexplained weight loss, anaemia or significant changes in bowel habits, require appropriate medical evaluation.";
