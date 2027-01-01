import type { GutPageData } from "./types";

/**
 * DRAFT 2027-01-01 (batch 2). NOINDEX and not in the sitemap until the clinic confirms it
 * treats acidity and gastritis (owner question). Semrush India: acidity ka ilaj 3,600 (KD 30),
 * ayurvedic medicine for acidity 2,400 (KD 23), gastritis treatment in ayurveda 1,300,
 * ayurvedic treatment for acidity 590 (KD 11).
 * No verified reflux/gastritis source in references.ts yet, so refs is empty (Sources section hides).
 */
export const AYURVEDIC_ACIDITY: GutPageData = {
  slug: "ayurvedic-treatment-for-acidity",
  metaTitle: "Ayurvedic Treatment for Acidity and Gastritis | IBS Clinic",
  metaDescription:
    "Burning, sour burps or a heavy stomach most days? How Ayurveda treats acidity (Amlapitta) and gastritis, what to change at home, and when to see a doctor first.",
  kicker: "Acidity and gastritis",
  h1: "Ayurvedic Treatment for Acidity and Gastritis",
  lead: "Occasional acidity after a heavy meal is common. When burning, sour burps or a heavy, uneasy stomach become a daily routine, antacids only buy time. Here is how Ayurveda looks at acidity, what helps, and when acidity needs a doctor first.",
  hinglish: "Roz khatti dakar aur seene mein jalan? Bina antacid ke din nahi nikalta?",
  hero: {
    file: "ayurvedic-acidity-hero.webp",
    alt: "A glass of cool coriander and fennel water beside a small bowl of amla on a kitchen counter",
    aspect: "4 / 3",
    prompt:
      "Calm Indian kitchen still life: a glass of pale coriander-fennel water, a small bowl of fresh amla, a few mint leaves, soft daylight. No people, no text, no brand names, no medicine packets.",
  },
  summary: [
    "Acidity usually means burning in the upper belly or chest, sour burps or a bitter taste, often after meals or at night.",
    "In Ayurveda this is Amlapitta: aggravated Pitta with weak digestion, made worse by spicy, sour and fried food, late meals and stress.",
    "Cooling herbs such as amla, coriander, fennel and yashtimadhu are commonly used, chosen by a doctor for your constitution.",
    "Meal timing, a lighter dinner and not lying down after eating help as much as any medicine.",
    "Chest pain with breathlessness or sweating, vomiting blood, black stools, trouble swallowing or weight loss need urgent medical care.",
  ],
  blocks: [
    {
      kind: "list",
      id: "signs",
      title: "Is it acidity?",
      intro: "Common signs of acidity and gastritis are:",
      items: [
        "Burning in the upper belly or behind the breastbone",
        "Sour burps, or sour or bitter fluid coming up into the mouth",
        "A heavy, full or uneasy stomach after small meals",
        "Nausea, or loss of appetite",
        "Symptoms worse after spicy, oily or late meals, or when lying down",
      ],
      outro: "Acidity often comes together with gas and bloating ([gas and bloating](/gas-and-bloating/)) or IBS. Treating them together works better than treating each one alone.",
    },
    {
      kind: "prose",
      id: "causes",
      title: "What keeps acidity coming back",
      paras: [
        "Long gaps between meals and then a large meal, late dinners, lying down soon after eating, and a lot of tea or coffee on an empty stomach are the most common everyday causes.",
        "Spicy, sour, fried and very salty food, alcohol and smoking irritate the stomach. So can painkillers such as ibuprofen, diclofenac and aspirin, especially if taken often or without food. Please do not stop a prescribed medicine on your own; ask your doctor.",
        "Stress and poor sleep make acidity worse for many people. Carrying extra weight around the belly also pushes acid upward.",
        "Gastritis that keeps returning can be caused by a stomach infection called H. pylori, which is found with a simple test and treated with prescribed medicines. If your acidity does not settle, ask your doctor whether you need this test.",
      ],
    },
    {
      kind: "prose",
      id: "ayurvedic-view",
      title: "How Ayurveda looks at acidity (Amlapitta)",
      paras: [
        "In Ayurveda, acidity is called Amlapitta. Pitta is the dosha of heat and digestion. When it is aggravated and digestion (Agni) is also weak, food sours in the stomach, causing burning, sour burps and heaviness.",
        "Pitta is aggravated by hot, spicy, sour and fried food, fermented food, alcohol, eating before the last meal is digested, anger, stress and staying up late.",
        "Ayurvedic treatment therefore cools and calms Pitta, restores proper digestion, and corrects the daily habits that keep setting it off.",
      ],
    },
    {
      kind: "list",
      id: "ayurvedic-medicines",
      title: "Ayurvedic herbs and medicines commonly used for acidity",
      intro: "These are widely used in Ayurveda. Which one suits you depends on your constitution and your symptoms, so take them on a doctor's advice.",
      items: [
        "Amla (Indian gooseberry): a cooling fruit, traditionally used for Pitta and acidity",
        "Dhaniya (coriander) and saunf (fennel): soaked overnight and taken as cool water",
        "Yashtimadhu (mulethi, liquorice root): used to soothe the stomach lining; not suitable for people with high blood pressure, kidney disease or in pregnancy without advice",
        "Shatavari: a cooling herb used in Pitta conditions",
        "Avipattikar churna: a classical formulation for Amlapitta; it also contains a laxative herb, so it is not for everyone",
        "Some classical acidity medicines contain processed minerals. These must be prescribed and monitored by a qualified Ayurvedic doctor",
      ],
      outro: "Good, large studies on these herbs are still limited. Do not combine several products on your own, and tell your doctor about other medicines you take, pregnancy or breastfeeding.",
    },
    {
      kind: "steps",
      id: "our-treatment",
      title: "How our doctors approach acidity",
      steps: [
        {
          title: "Full history",
          body: "When the burning comes, your meal times, tea and coffee, painkillers, sleep, stress and any antacids you already take.",
        },
        {
          title: "Safety check",
          body: "If there are warning signs, or acidity that has not settled for weeks, we tell you which tests or specialist to see first.",
        },
        {
          title: "A Pitta-calming plan",
          body: "Ayurvedic medicine chosen for your constitution, with food and routine changes that fit your day.",
        },
        {
          title: "Stepping down antacids",
          body: "If you take antacids daily, we plan how to reduce them safely with the doctor who prescribed them, rather than stopping suddenly.",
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
        "Eat at fixed times and do not go more than 4 hours without food during the day",
        "Keep dinner light and finish it 2 to 3 hours before bed",
        "Do not lie down, bend or exercise hard right after eating",
        "Raise the head end of your bed a little if acidity comes at night",
        "Cut down on tea and coffee, especially on an empty stomach",
        "Reduce spicy, sour, fried and fermented food for a few weeks",
        "Chew food well and eat sitting down, without screens",
        "Stop smoking and cut down alcohol",
      ],
    },
    {
      kind: "note",
      id: "red-flags",
      tone: "care",
      title: "Get medical help first if you have",
      body: "Chest pain or pressure, especially with breathlessness, sweating, or pain spreading to the arm or jaw: this can be the heart, so get emergency help. Also see a doctor promptly for vomiting blood or material like coffee grounds, black stools, difficulty or pain in swallowing, unexplained weight loss, repeated vomiting, or new acidity after the age of 50.",
    },
  ],
  faq: [
    {
      q: "Which Ayurvedic medicine is best for acidity?",
      a: "There is no single best medicine for everyone. Amla, coriander, fennel, yashtimadhu and Avipattikar churna are commonly used, but the right one depends on your constitution, symptoms and other health conditions. A doctor should choose it.",
    },
    {
      q: "Can acidity be treated permanently?",
      a: "There is no guaranteed one-time fix. Many people stay free of acidity for long periods once meal timing, diet and stress are corrected. It can return with old habits, so the routine matters after treatment too.",
    },
    {
      q: "Is it safe to take antacids every day?",
      a: "Occasional antacids are generally fine. If you need them every day for more than 2 weeks, see a doctor to find the cause instead of continuing on your own.",
    },
    {
      q: "What is the difference between acidity and gastritis?",
      a: "Acidity usually describes burning and sour burps from acid coming up. Gastritis means the stomach lining is inflamed, which can cause pain, nausea and a full feeling. They often occur together and share many causes.",
    },
    {
      q: "Is cold milk good for acidity?",
      a: "It may soothe briefly, but it does not treat the cause, and it bothers people with lactose intolerance or IBS. Coriander-fennel water is a gentler option for many people.",
    },
    {
      q: "Acidity ka ilaj kya hai?",
      a: "Samay par khana khayein, raat ka khana halka aur jaldi lein, khane ke turant baad na letein, aur chai-coffee kam karein. Ayurveda mein amla, dhaniya, saunf aur mulethi jaise thandak dene wale dravya doctor ki salah se diye jaate hain. Seene mein dard ke saath saans phoole ya paseena aaye to turant emergency mein jaayein.",
      hi: true,
    },
  ],
  refs: [],
  next: ["gas-and-bloating", "ibs-diet", "ibs-and-metabolic-health"],
  updated: "1 January 2027",
};
