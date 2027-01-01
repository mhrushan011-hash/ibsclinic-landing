import type { GutPageData } from "./types";

/**
 * Drafted 2027-01-01 (batch 2). The only page for the in-person clinic in Virar West.
 * Targets "IBS specialist/doctor in Mumbai" (homepage sits at 8.1) plus Virar, Vasai, Thane.
 * The homepage keeps "IBS Clinic Mumbai" / "IBS treatment in Mumbai" (ranks 1–3): do not copy its wording.
 * NAP checked against Google Business Profile on 2027-01-01. Opening hours are deliberately NOT
 * stated: GBP (Mon–Sat 10–1 and 5–9) disagrees with the site (Mon–Sat 9–8; Mon–Fri 9–6) until the clinic confirms.
 * Local rules: no "near me", no travel-time promises, doctors are Ayurvedic physicians (not gastroenterologists).
 */
export const IBS_MUMBAI: GutPageData = {
  slug: "ibs-specialist-in-mumbai",
  metaTitle: "IBS Specialist Doctor in Mumbai | Virar West Clinic",
  metaDescription:
    "See an IBS doctor in person at our Virar West clinic, for patients from Virar, Vasai, Nalasopara, Palghar, Borivali and Thane. Book a free evaluation.",
  kicker: "Mumbai clinic",
  h1: "IBS Specialist Doctor in Mumbai, at Our Virar West Clinic",
  lead: "IBS Clinic's only physical clinic is in Virar West. If you live in Mumbai or nearby and would rather sit across the table from your doctor, this is where you can see us in person. If travel is hard, the same doctors also see you by video or phone.",
  hinglish: "Mumbai mein IBS doctor dhoondh rahe hain? Virar West mein aakar mil sakte hain.",
  hero: {
    file: "mumbai-clinic-hero.webp",
    alt: "The IBS Clinic consultation room in Virar West, Mumbai",
    aspect: "4 / 3",
    prompt:
      "Real photograph of the IBS Clinic consultation room or entrance in Virar West. Use only a real photo supplied by the clinic; do not generate. No patient faces.",
  },
  summary: [
    "Our clinic is at Shop No. 2, HDIL Residency Park-1, Wing A1, opposite Star Bazaar, Narangi Bypass, Virar (West), Mumbai 401303.",
    "The clinic is within reach of Virar, Vasai, Nalasopara, Palghar, Boisar, Mira-Bhayandar, Borivali and Thane.",
    "You see an Ayurvedic doctor who works with IBS every day: constipation, loose stools, gas, bloating and pain.",
    "Please call +91 750 033 4343 before you come, so a doctor is free when you arrive.",
    "If you cannot travel, book an online consultation with the same doctors.",
  ],
  blocks: [
    {
      kind: "prose",
      id: "visit",
      title: "Visiting the clinic",
      paras: [
        "The clinic is at Shop No. 2, HDIL Residency Park-1, Wing A1, on Narangi Bypass Road in Virar West, opposite Star Bazaar. The nearest railway station is Virar, about 2 km away.",
        "Please call +91 750 033 4343 or WhatsApp us before you come. Calling first means a doctor can give you proper time when you arrive.",
        "Bring any reports you have (blood tests, stool tests, ultrasound, colonoscopy), a list of every medicine, churna and supplement you take, and if you can, a week's note of your meals and bowel movements.",
      ],
    },
    {
      kind: "steps",
      id: "first-visit",
      title: "What happens at your first visit",
      steps: [
        {
          title: "Your story, in full",
          body: "How long it has been going on, your stool pattern, what makes it worse, your meals and work hours, sleep, stress and every treatment you have tried.",
        },
        {
          title: "Checking it is IBS",
          body: "The doctor looks for warning signs that need tests or a specialist first, and tells you plainly if they do.",
        },
        {
          title: "Your IBS type and Ayurvedic pattern",
          body: "Constipation-type, diarrhoea-type or mixed, and your constitution (Prakriti), because the plan is different for each.",
        },
        {
          title: "A written plan",
          body: "Ayurvedic medicine chosen for you, food changes that fit Mumbai meals and work hours, and a daily routine.",
        },
        {
          title: "Follow-up",
          body: "Come back to the clinic or continue by phone or video, whichever is easier for you.",
        },
      ],
    },
    {
      kind: "list",
      id: "areas",
      title: "Reaching us from around Mumbai",
      intro: "The clinic is on the western line, within reach of:",
      items: [
        "Virar, Vasai and Nalasopara",
        "Palghar and Boisar",
        "Mira Road and Bhayandar",
        "Borivali, Kandivali and Malad",
        "Thane and Kalyan",
      ],
      outro: "Patients from south and central Mumbai, Navi Mumbai and the rest of India usually start with an [online consultation](/book-an-appointment/) and visit only if they want to.",
    },
    {
      kind: "prose",
      id: "mumbai-life",
      title: "Why IBS flares in Mumbai routines",
      paras: [
        "Long train commutes make many people hold back the urge to pass stool, and over months that trains the bowel to ignore the signal. Early starts mean skipped breakfasts, then a large late dinner, which is hard on a sensitive gut.",
        "Office tea several times a day, late-night work and irregular sleep all make IBS worse. That is why fixing the timing of meals and the morning toilet routine matters as much as the food.",
      ],
    },
    {
      kind: "versus",
      id: "food-swaps",
      title: "Mumbai food: easier swaps for an IBS gut",
      intro: "You do not have to give up local food. Changing the base of the meal often helps more than cutting flavour.",
      left: {
        title: "Often triggers symptoms",
        items: [
          "Vada pav or pav bhaji (wheat pav, onion, garlic, cauliflower, peas)",
          "Misal with sprouted matki",
          "Onion-heavy poha from a stall",
          "Several cups of milky cutting chai",
          "Fried snacks on an empty stomach",
        ],
      },
      right: {
        title: "Easier for many people",
        items: [
          "Rice bhakri or jowar bhakri with a simple sabzi",
          "Home poha with potato, peanuts and lemon, less onion",
          "Fish or egg curry with rice",
          "Lactose-free milk in chai, or fewer cups",
          "A banana or a handful of peanuts before a long commute",
        ],
      },
      outro: "Everyone's triggers are different. Your doctor helps you test foods back in one by one instead of cutting everything. More ideas: [IBS diet](/ibs-diet/).",
    },
    {
      kind: "prose",
      id: "online-option",
      title: "Can't come to Virar? See the same doctors online",
      paras: [
        "The trip to Virar can be long from south Mumbai or Navi Mumbai. The online consultation is with the same doctors and follows the same plan: a video or phone call, a written plan, and medicines couriered to your home.",
        "You can start online and visit the clinic later, or the other way round.",
      ],
    },
    {
      kind: "note",
      id: "red-flags",
      tone: "care",
      title: "See a doctor urgently first if you have",
      body: "Blood in the stool or black stools, unexplained weight loss, fever with diarrhoea, diarrhoea that wakes you at night, severe or worsening belly pain, or a new change in bowel habit after the age of 50. These need tests, and we will tell you where to get them.",
    },
  ],
  faq: [
    {
      q: "Where is IBS Clinic in Mumbai?",
      a: "Shop No. 2, HDIL Residency Park-1, Wing A1, opposite Star Bazaar, Narangi Bypass, Virar (West), Mumbai 401303. Virar railway station is about 2 km away.",
    },
    {
      q: "Do I need an appointment?",
      a: "Please call +91 750 033 4343 or WhatsApp us before you come, so a doctor has time for you when you arrive.",
    },
    {
      q: "Are your doctors gastroenterologists?",
      a: "No. Our doctors are Ayurvedic physicians who work with IBS every day, led by our founder, a naturopath. If you need an endoscopy, colonoscopy or other tests, we will tell you and you can get them done with a gastroenterologist.",
    },
    {
      q: "Do you have a clinic in south Mumbai, Thane or Navi Mumbai?",
      a: "No. Virar West is our only physical clinic. Patients from other parts of Mumbai usually consult online with the same doctors.",
    },
    {
      q: "What should I bring to my first visit?",
      a: "Any reports you have, a list of all medicines, churnas and supplements you take, and if possible a week's note of your meals and bowel movements.",
    },
    {
      q: "Mumbai mein IBS ka ilaj kahan hota hai?",
      a: "Hamara clinic Virar West mein hai, Star Bazaar ke saamne, Narangi Bypass par. Aane se pehle +91 750 033 4343 par call karein. Door rehte hain to wahi doctor video ya phone par bhi dekhte hain.",
      hi: true,
    },
  ],
  refs: ["R9"],
  next: ["ibs-diet", "incomplete-evacuation", "gas-and-bloating"],
  updated: "1 January 2027",
};
