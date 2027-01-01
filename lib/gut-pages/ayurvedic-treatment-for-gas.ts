import type { GutPageData } from "./types";

/**
 * Drafted 2027-01-01 (batch 2). Targets: ayurvedic medicine for gas (1,000/mo, KD 12),
 * ayurvedic remedy for gas (880, KD 11), best ayurvedic medicine for gas (1,000, KD 10).
 * /gas-and-bloating/ explains why bloating builds through the day; this page is about treatment.
 * Keep acidity/reflux claims out: the clinic has not yet confirmed it treats acidity.
 */
export const AYURVEDIC_GAS: GutPageData = {
  slug: "ayurvedic-treatment-for-gas",
  metaTitle: "Ayurvedic Medicine and Treatment for Gas | IBS Clinic",
  metaDescription:
    "Ayurvedic medicine for gas: how Ayurveda treats frequent gas, which herbs and churnas doctors use, what to check on the label, and when gas needs a doctor.",
  kicker: "Ayurvedic treatment",
  h1: "Ayurvedic Treatment for Gas",
  lead: "Passing gas and feeling bloated now and then is normal. When it happens most days, spoils your evenings or keeps you away from people, it is worth treating properly. Here is how Ayurveda treats gas, which medicines are commonly used, and how our doctors choose them for you.",
  hinglish: "Gas ki Ayurvedic dawa dhoondh rahe hain? Pehle samjhiye kaun si aapke liye sahi hai.",
  hero: {
    file: "ayurvedic-gas-hero.webp",
    alt: "A small bowl of fennel and cumin seeds beside a cup of warm water on a kitchen counter",
    aspect: "4 / 3",
    prompt:
      "Calm Indian kitchen still life: a small steel bowl of fennel seeds, a pinch of cumin and ajwain on a wooden board, a cup of warm water, soft morning light. No people, no text, no brand names, no medicine packets.",
  },
  summary: [
    "Most gas comes from food that is not fully digested in the small intestine and is then fermented by bacteria in the large intestine.",
    "In Ayurveda, frequent gas and bloating are mainly linked to weak Agni (digestive fire) and disturbed Vata.",
    "Fennel, cumin, ajwain, ginger and hing are the kitchen herbs most often used. Formulations such as Hingvashtak churna are used on a doctor's advice.",
    "Gas that comes with constipation, loose stools or belly pain is often part of IBS, and treating only the gas rarely lasts.",
    "Weight loss, blood in the stool, vomiting or severe pain needs a medical check first.",
  ],
  blocks: [
    {
      kind: "list",
      id: "is-it-normal",
      title: "When is gas a problem?",
      intro: "Everyone passes gas several times a day. It is worth getting help if, for weeks at a time, you notice:",
      items: [
        "Gas or bloating most days, not just after a heavy meal",
        "Gas with belly pain that eases after passing stool",
        "Gas along with constipation, loose stools, or both in turns",
        "Burping or gas that starts soon after almost every meal",
        "Cutting out more and more foods and still feeling bloated",
      ],
      outro: "If your belly is flat in the morning and swollen by night, read [why bloating gets worse by evening](/gas-and-bloating/).",
    },
    {
      kind: "prose",
      id: "causes",
      title: "Find the cause before choosing a medicine",
      paras: [
        "Gas usually comes from food that ferments in the large intestine, from swallowed air, or from constipation. We explain this in detail in [why bloating gets worse by evening](/gas-and-bloating/).",
        "When gas comes with a change in bowel habit or belly pain that eases after the toilet, it is often [IBS](/blogs/what-is-ibs/). Less often it is lactose intolerance, SIBO or another condition that needs tests. This is why the same churna works for one person and not for another.",
      ],
    },
    {
      kind: "prose",
      id: "ayurvedic-view",
      title: "How Ayurveda looks at gas",
      paras: [
        "In Ayurveda, gas and bloating (Adhmana, Anaha) are mainly linked to Vata dosha, the force of movement in the body, and to weak Agni, the digestive fire.",
        "When Agni is low, food is not digested fully and forms Ama, a heavy, sticky residue. Ama and disturbed Vata together cause gas, a heavy belly, rumbling and irregular bowels.",
        "So Ayurvedic treatment does two things at once: it strengthens digestion so less gas forms, and it settles Vata so the gas that does form moves out easily.",
      ],
    },
    {
      kind: "list",
      id: "ayurvedic-medicines",
      title: "Ayurvedic herbs and medicines commonly used for gas",
      intro: "These are widely used in Ayurveda. Which one suits you depends on your constitution, your stool pattern and what else you have, so take them on a doctor's advice.",
      items: [
        "Saunf (fennel): chewed after meals or taken as a light tea, traditionally used for gas and a heavy stomach",
        "Jeera (cumin) and ajwain (carom seeds): used in cooking or as warm water, for gas and cramps",
        "Adrak (ginger): fresh or dry, used to strengthen digestion before meals",
        "Hing (asafoetida): a pinch in cooking, a classic Ayurvedic remedy for gas",
        "Hingvashtak churna: a classical formulation of hing, ginger, black pepper, long pepper and cumin, taken with the first bites of a meal on a doctor's advice",
        "[Triphala](/blogs/triphala-for-ibs/): when gas comes with constipation, under guidance",
        "Many market 'gas churnas' also contain strong laxatives such as senna. Check the label before taking one every day ([laxative habit](/laxative-dependency/))",
      ],
      outro: "Good, large studies on these herbs are still limited. Please do not combine several churnas on your own, and tell your doctor about any other medicines you take, pregnancy or breastfeeding.",
    },
    {
      kind: "steps",
      id: "our-treatment",
      title: "How we treat frequent gas at IBS Clinic",
      intro: "Our doctors first find out why the gas forms, then treat that, not just the gas.",
      steps: [
        {
          title: "Full history",
          body: "When the gas starts, which meals make it worse, your stool pattern, sleep, stress, water intake and every churna or tablet you already use.",
        },
        {
          title: "Rule out other causes",
          body: "If anything suggests lactose intolerance, SIBO, coeliac disease or a thyroid problem, we tell you which tests to get first.",
        },
        {
          title: "Digestion first",
          body: "An Ayurvedic plan to strengthen Agni and settle Vata, chosen for your constitution, not from a standard packet.",
        },
        {
          title: "Food and routine",
          body: "Regular meal times, a lighter dinner, and a short trial of cutting the foods that trigger you, then bringing them back one by one.",
        },
        {
          title: "Follow-up",
          body: "Your doctor reviews how you are doing and adjusts the plan as you go.",
        },
      ],
    },
    {
      kind: "list",
      id: "using-remedies",
      title: "How our doctors use these remedies",
      intro: "Kitchen herbs and churnas work best as part of a plan, not as a daily habit on their own.",
      items: [
        "One remedy at a time, chosen for your stool pattern: what helps gas with constipation can worsen gas with loose stools",
        "Taken at the right time: some before meals to support digestion, some after meals for heaviness",
        "For a set period, then reviewed, instead of taking a churna every day for years",
        "Always with food and routine changes ([what to eat in IBS](/ibs-diet/)), because a remedy cannot undo a late, heavy dinner every night",
        "Constipation is treated first when it is there ([toilet posture](/toilet-posture-for-constipation/))",
      ],
      outro: "For simple home tips in Hindi, read [pet mein gas ka gharelu ilaj](/blogs/pet-mein-gas-ka-ilaj/).",
    },
    {
      kind: "versus",
      id: "gas-vs-ibs",
      title: "Just gas, or IBS?",
      intro: "Many people treat gas for years when the real problem is IBS.",
      left: {
        title: "More likely simple gas",
        items: [
          "Comes after a few obvious foods",
          "Normal bowel habit",
          "Settles within a day",
        ],
      },
      right: {
        title: "More likely IBS",
        items: [
          "Most days, for months",
          "Constipation, loose stools or both",
          "Belly pain that eases after the toilet",
          "Worse with stress",
        ],
      },
      outro: "If the right column sounds like you, read about [IBS symptoms](/blogs/ibs-symptoms/) or book a free evaluation below.",
    },
    {
      kind: "note",
      id: "red-flags",
      tone: "care",
      title: "See a doctor first if you have",
      body: "Unexplained weight loss, blood in the stool or black stools, repeated vomiting, severe or worsening belly pain, a swollen belly that does not go down, difficulty swallowing, or a new change in bowel habit after the age of 50. Chest pain with breathlessness, sweating or pain in the arm or jaw can be the heart, not gas: get emergency help.",
    },
  ],
  faq: [
    {
      q: "Which Ayurvedic medicine is best for gas?",
      a: "There is no single best medicine for everyone. Fennel, cumin, ajwain, ginger and hing are the most used, and Hingvashtak churna is a common classical formulation. The right choice depends on your constitution and your bowel pattern, so a doctor should choose it.",
    },
    {
      q: "Is Hingvashtak churna safe to take daily?",
      a: "It is a classical formulation and is usually taken for a limited period on a doctor's advice. It is warming, so it may not suit people with acidity, ulcers or loose stools, and it is not advised in pregnancy without a doctor. Ask your doctor about the dose and how long to take it.",
    },
    {
      q: "Can I take a gas churna every day?",
      a: "It is better not to without advice. Many churnas contain strong laxatives such as senna, and daily use can make the bowel dependent on them. Ask a doctor which one suits you and for how long.",
    },
    {
      q: "How long does Ayurvedic treatment for gas take?",
      a: "It differs from person to person. It depends on the cause, how long you have had the problem, and whether there is IBS or constipation underneath. Your doctor reviews your progress at follow-ups and adjusts the plan.",
    },
    {
      q: "Is gas a sign of something serious?",
      a: "Usually not. But gas with weight loss, blood in the stool, vomiting, severe pain or a new change in bowel habit after 50 needs a medical check.",
    },
    {
      q: "Gas ki Ayurvedic dawa kaun si sabse achhi hai?",
      a: "Sabke liye ek hi dawa sahi nahi hoti. Saunf, jeera, ajwain, adrak aur hing sabse zyada use hote hain, aur Hingvashtak churna ek classical dawa hai. Kaun si dawa aapke liye theek hai, yeh aapke pet aur stool ke pattern par depend karta hai, isliye doctor se poochkar lein.",
      hi: true,
    },
  ],
  refs: ["R9"],
  next: ["gas-and-bloating", "ibs-diet", "laxative-dependency"],
  updated: "2 January 2027",
};
