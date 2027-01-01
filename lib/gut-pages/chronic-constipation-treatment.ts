import type { GutPageData } from "./types";

/**
 * DRAFT (2027-01-01) — not linked from anywhere and not in the sitemap.
 * Brief: IBS Clinic/2027 Q1/growth-plan/new-landing-pages-2027-01.md
 * Every "[CLINIC TO CONFIRM: …]" marker must be replaced with the clinic's own
 * answer, and a doctor must review the whole page, before it goes live.
 */
export const CHRONIC_CONSTIPATION: GutPageData = {
  slug: "chronic-constipation-treatment",
  metaTitle: "Ayurvedic Treatment for Chronic Constipation | IBS Clinic",
  metaDescription:
    "Constipated for months, or dependent on churna and laxatives? How our Ayurvedic doctors treat chronic constipation, what it involves and how long it takes.",
  kicker: "Chronic constipation",
  h1: "Ayurvedic Treatment for Chronic Constipation",
  lead: "If you have been constipated for months, or cannot pass stool without a churna or laxative, you are not alone. Here is what keeps constipation going, how Ayurveda looks at it, and how our doctors build a plan around your own pattern.",
  hinglish: "Roz zor lagana padta hai? Bina churan ke pet saaf nahi hota?",
  hero: {
    file: "chronic-constipation-hero.webp",
    alt: "A calm morning kitchen with a glass of warm water, a small bowl of triphala powder and fresh papaya",
    aspect: "4 / 3",
    prompt:
      "Warm, calm morning still life in an Indian home kitchen: a steel glass of warm water, a small brass bowl of brown herbal powder, a few slices of ripe papaya on a plate, soft window light. No people, no text, no brand names, no medicine packets. Reassuring and natural.",
  },
  summary: [
    "Constipation is usually called chronic when it has lasted for about 3 months or more.",
    "Churnas and laxatives can move the stool, but they do not fix the reason it got stuck.",
    "In Ayurveda, long-standing constipation is mainly linked to disturbed Apana Vata, the force that governs elimination.",
    "Our doctors look at your diet, routine, IBS type and any laxative use, then build a plan with Ayurvedic medicine, food and routine changes, and a safe step-down from laxatives.",
    "Blood in the stool, weight loss or a new change in bowel habit after 50 needs a medical check first.",
  ],
  blocks: [
    {
      kind: "list",
      id: "signs",
      title: "Is this chronic constipation?",
      intro: "You may have chronic constipation if, for about 3 months or more, you notice several of these:",
      items: [
        "Fewer than 3 bowel movements a week",
        "Hard, dry or lumpy stools",
        "Straining, or sitting on the toilet for a long time",
        "A feeling that the bowel has not fully emptied ([incomplete evacuation](/incomplete-evacuation/))",
        "Needing a churna, syrup or laxative most nights to go at all",
        "Bloating, gas or a heavy stomach that eases after passing stool",
      ],
      outro: "If your constipation comes with belly pain that eases after a bowel movement, it may be [IBS with constipation (IBS-C)](/blogs/ibs-constipation/). The treatment plan is different, so it is worth knowing which one you have.",
    },
    {
      kind: "prose",
      id: "causes",
      title: "Why constipation becomes long-term",
      paras: [
        "Constipation rarely has one cause. More often, a few small things add up: too little fibre or water, irregular meal times, long hours of sitting, late dinners, travel, and stress.",
        "A very common habit is holding back the urge because of work, travel or an unfamiliar toilet. Ayurveda calls this Vega Dharana, the suppression of natural urges, and treats it as a cause of disease in its own right. Over time the bowel signal gets weaker.",
        "Some medicines, low thyroid and diabetes can slow the bowel ([thyroid, diabetes and constipation](/blogs/thyroid-diabetes-constipation/)). In some people the pelvic muscles tighten when they should relax, so even soft stool is hard to pass ([pelvic floor problems](/pelvic-floor-dysfunction/)).",
        "Regular churna or stimulant laxative use can then become a cycle of its own: the bowel clears strongly, there is nothing to pass for a day or two, and the dose is taken again ([laxative dependency](/laxative-dependency/)).",
      ],
    },
    {
      kind: "prose",
      id: "ayurvedic-view",
      title: "How Ayurveda looks at constipation",
      paras: [
        "In Ayurveda, constipation (Vibandha) is mostly seen as a Vata problem. Vata is dry, light and cold by nature. When it builds up in the large intestine, stools become dry and hard, and the downward movement of elimination, governed by Apana Vata, weakens.",
        "That is why Ayurvedic care for constipation focuses on warmth, moisture and regularity: warm cooked food, enough healthy fat such as ghee, fixed meal and toilet times, and herbs chosen for your constitution (Prakriti) and current imbalance.",
        "Two people with the same constipation can need very different plans. One may need more fibre and water, another may already eat plenty of fibre and feel more bloated with every spoon of husk. This is why we assess first and prescribe second.",
      ],
    },
    {
      kind: "steps",
      id: "our-treatment",
      title: "How we treat chronic constipation at IBS Clinic",
      intro: "Every plan is built around your own pattern. This is what it usually involves:",
      steps: [
        {
          title: "A detailed assessment",
          body: "Our doctors take your full history: how long it has lasted, stool pattern, diet, routine, sleep, stress, other conditions, and every churna, syrup or tablet you use. They also check whether this is IBS-C, a pelvic floor problem or simple chronic constipation.",
        },
        {
          title: "A personalised Ayurvedic formulation",
          body: "Herbs are chosen for your constitution and pattern, not from a standard packet. [CLINIC TO CONFIRM: which types of formulations are used, and whether they are prepared in-house.]",
        },
        {
          title: "A food and routine plan",
          body: "A practical plan for your kitchen: what to eat, when to eat, water, ghee and fibre in the right amounts, plus a fixed morning toilet routine and [toilet posture](/toilet-posture-for-constipation/).",
        },
        {
          title: "A safe step-down from laxatives",
          body: "If you depend on a churna or laxative, we do not ask you to stop on day one. We reduce it slowly as the new routine starts working.",
        },
        {
          title: "Regular follow-ups",
          body: "The plan is adjusted as your bowel responds. [CLINIC TO CONFIRM: how often follow-ups happen, and whether they are by phone, video or in person.]",
        },
      ],
      note: "[CLINIC TO CONFIRM: whether Basti (medicated enema) or other Panchakarma therapies are offered at the Mumbai clinic, and for whom.]",
    },
    {
      kind: "list",
      id: "ayurvedic-medicines",
      title: "Ayurvedic medicines commonly used for constipation",
      intro: "These are some of the best-known options. Each suits some people and not others, so take them only on a doctor's advice, especially for long-term use.",
      items: [
        "Triphala, a blend of amla, haritaki and bibhitaki, is the most widely used Ayurvedic preparation for the bowel. It is usually taken at night with warm water. It is not suitable for everyone, for example during pregnancy or with loose motions. Read more in [Triphala for IBS and constipation](/blogs/triphala-for-ibs/).",
        "Haritaki on its own is traditionally used to support regular elimination and to calm Vata.",
        "Isabgol (psyllium husk) is a bulk-forming fibre. It needs plenty of water, and in some people it adds to bloating. See [how to take isabgol safely](/blogs/isabgol-for-ibs/).",
        "Many ready-made churnas and bedtime syrups contain stimulant herbs such as senna. They can help in the short term, but daily use for long periods is not advised. Check the label or ask us.",
      ],
      outro: "Good-quality trials on Ayurvedic herbs for constipation are still limited. That is one more reason to match the herb to the person, under a doctor's care, rather than rotating through products.",
    },
    {
      kind: "list",
      id: "home-measures",
      title: "What you can start at home today",
      items: [
        "Drink a glass or two of warm water soon after waking up",
        "Keep a fixed time for the toilet each morning, and do not ignore the urge during the day",
        "Eat warm, cooked meals at regular times, and keep dinner early and light",
        "Add a little ghee to your food, if your doctor agrees ([warm water and ghee for constipation](/blogs/warm-water-and-ghee-for-constipation/))",
        "Include fruits such as ripe papaya and banana ([banana and papaya for constipation](/blogs/banana-and-papaya-for-constipation/))",
        "Raise your feet on a small stool and breathe out slowly while passing stool ([toilet posture](/toilet-posture-for-constipation/))",
        "Walk for 20 to 30 minutes a day, and try gentle yoga ([yoga for IBS and constipation](/blogs/yoga-for-ibs-and-constipation/))",
      ],
      outro: "If these steps have not helped after a few weeks, or you already do them all and are still stuck, it is time for a proper assessment.",
    },
    {
      kind: "prose",
      id: "how-long",
      title: "How long does treatment take?",
      paras: [
        "It depends on how long you have had constipation, whether you use laxatives every day, and whether IBS or a pelvic floor problem is part of the picture.",
        "[CLINIC TO CONFIRM: a realistic range, for example when most patients first notice a change and how long a typical plan runs.]",
        "The aim is a bowel that works with a simple routine, not a new product you need forever. We will be honest with you about what to expect at your first consultation.",
      ],
    },
    {
      kind: "note",
      id: "red-flags",
      tone: "care",
      title: "See a doctor first if you have",
      body: "Blood in the stool or black stools, unexplained weight loss, severe or worsening belly pain, vomiting, a new change in bowel habit after the age of 50, anaemia, or a family history of bowel cancer. These need a medical check before any Ayurvedic or home treatment.",
    },
    {
      kind: "prose",
      id: "patient-story",
      title: "A patient's experience",
      paras: [
        "[CLINIC TO CONFIRM: one constipation patient story, shared with written consent: age, how long they had constipation, what the plan involved, and how they are now. First name or initials only.]",
      ],
    },
  ],
  faq: [
    {
      q: "Which Ayurvedic medicine is best for constipation?",
      a: "There is no single best medicine for everyone. Triphala, haritaki and isabgol are widely used, but the right choice depends on your constitution, your stool pattern and whether you also have IBS. A doctor should choose and review it.",
    },
    {
      q: "Can chronic constipation be treated permanently?",
      a: "There is no guaranteed one-time fix. Many people do reach a point where a simple routine keeps the bowel regular without daily laxatives. Constipation can return with changes in diet, travel or stress, so the routine matters long after the treatment plan ends.",
    },
    {
      q: "Is it safe to take Triphala every day?",
      a: "Many people take Triphala for short periods without problems, but it is not right for everyone, including during pregnancy or with loose motions. For long-term daily use, ask a doctor to review it.",
    },
    {
      q: "How do I stop depending on laxatives or churna?",
      a: "Do not stop suddenly after long use. Work on the causes first, such as meal timing, water, fibre, posture and the toilet routine, and reduce the laxative slowly with your doctor.",
    },
    {
      q: "Purani kabz ka ilaj kya hai?",
      a: "Purani kabz mein sirf churan lena kaafi nahi hota. Khaane ka time, garam paani, ghee, fibre, subah ka fixed toilet time aur sahi posture zaroori hain. Saath mein doctor aapki prakriti dekhkar sahi Ayurvedic dawa chunte hain. Churan achanak band na karein.",
      hi: true,
    },
    {
      q: "I have gas and constipation together. What should I do?",
      a: "Gas and bloating often get better once stool moves regularly. Start with warm cooked meals, an early dinner and a fixed morning routine. Some fibres, including isabgol, can add gas in some people, so increase them slowly. If it continues, get assessed, because IBS-C is common in this pattern.",
    },
    {
      q: "Can I consult online?",
      a: "Yes. The first evaluation is free and takes about 15 minutes by phone or video, from anywhere in India. You can also visit our clinic in Mumbai.",
    },
  ],
  refs: ["R8", "R9", "R7"],
  next: ["laxative-dependency", "pelvic-floor-dysfunction", "toilet-posture-for-constipation"],
  updated: "1 January 2027",
};
