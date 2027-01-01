import type { GutPageData } from "./types";

/**
 * Drafted 2027-01-01 (batch 2). Targets: ayurvedic medicine for gas (1,000/mo, KD 12),
 * ayurvedic remedy for gas (880, KD 11), best ayurvedic medicine for gas (1,000, KD 10).
 * /gas-and-bloating/ explains why bloating builds through the day; this page is about treatment.
 * Keep acidity/reflux claims out: the clinic has not yet confirmed it treats acidity.
 */
export const AYURVEDIC_GAS: GutPageData = {
  slug: "ayurvedic-treatment-for-gas",
  metaTitle: "Ayurvedic Treatment for Gas and Bloating | IBS Clinic",
  metaDescription:
    "Gas and bloating most days? How Ayurveda looks at gas, which herbs and kitchen remedies are commonly used, what to avoid, and when gas needs a doctor.",
  kicker: "Gas and bloating",
  h1: "Ayurvedic Treatment for Gas and Bloating",
  lead: "Passing gas and feeling bloated now and then is normal. When it happens most days, spoils your evenings or keeps you away from people, it is worth treating properly. Here is how Ayurveda looks at gas, what is commonly used, and how our doctors work out the cause.",
  hinglish: "Roz pet phool jaata hai? Khana khate hi gas banne lagti hai?",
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
        "Bloating that builds through the day and is worst in the evening",
        "A belly that looks visibly swollen by night",
        "Gas with belly pain that eases after passing stool",
        "Gas along with constipation, loose stools, or both in turns",
        "Burping or gas that starts soon after almost every meal",
        "Cutting out more and more foods and still feeling bloated",
      ],
      outro: "If this sounds like your evenings, read [why bloating builds through the day](/gas-and-bloating/).",
    },
    {
      kind: "prose",
      id: "causes",
      title: "What causes frequent gas",
      paras: [
        "Some carbohydrates, such as those in rajma, chole, onion, garlic, cabbage, wheat and some fruits, are not fully absorbed in the small intestine. Bacteria in the large intestine ferment them, and that makes gas. This is normal, but a sensitive gut feels it much more.",
        "Other common reasons are eating fast or talking while eating, fizzy drinks, chewing gum, long gaps between meals and then a heavy meal, and constipation, because stool sitting in the bowel keeps fermenting.",
        "When gas comes with a change in bowel habit or belly pain that eases after the toilet, it is often [IBS](/blogs/what-is-ibs/). Less often, it can be lactose intolerance, SIBO (bacterial overgrowth in the small intestine) or another condition that needs tests.",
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
      id: "home-measures",
      title: "What you can start at home today",
      items: [
        "Eat at regular times, slowly, and stop talking while you chew",
        "Keep dinner lighter and at least 2 to 3 hours before bed",
        "Sip warm water through the day instead of cold drinks",
        "Walk for 10 to 15 minutes after meals",
        "Cut fizzy drinks, chewing gum and drinking through a straw",
        "Use hing, jeera and ginger when cooking pulses, and soak and rinse pulses well",
        "Write a food and symptom diary for 2 weeks to find your own triggers ([what to eat in IBS](/ibs-diet/))",
        "If you are constipated, treat that first ([toilet posture](/toilet-posture-for-constipation/))",
      ],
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
      q: "What is the fastest home remedy for gas?",
      a: "A short walk, sitting upright, and a cup of warm water with a pinch of ajwain or fennel help many people. If you need something every day, find the cause instead of relying on a remedy.",
    },
    {
      q: "Can I take a gas churna every day?",
      a: "It is better not to without advice. Many churnas contain strong laxatives such as senna, and daily use can make the bowel dependent on them. Ask a doctor which one suits you and for how long.",
    },
    {
      q: "Why do I get gas after every meal?",
      a: "Eating fast, long gaps between meals, trigger foods and constipation are common reasons. Gas after almost every meal, especially with pain or a change in bowel habit, is often part of IBS and is worth a proper assessment.",
    },
    {
      q: "Is gas a sign of something serious?",
      a: "Usually not. But gas with weight loss, blood in the stool, vomiting, severe pain or a new change in bowel habit after 50 needs a medical check.",
    },
    {
      q: "Roz gas banti hai, kya karein?",
      a: "Khana dheere aur samay par khayein, raat ka khana halka rakhein, khane ke baad thoda tahlein, aur cold drink kam karein. Agar gas ke saath kabz, dast ya pet dard bhi hai, to yeh IBS ho sakta hai. Neeche form bharke free evaluation book karein.",
      hi: true,
    },
  ],
  refs: ["R9"],
  next: ["gas-and-bloating", "ibs-diet", "laxative-dependency"],
  updated: "1 January 2027",
};
