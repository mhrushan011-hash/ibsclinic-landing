import type { BlogPost } from "../types";

// DRAFT (N26, 2026-12-15). Not registered in lib/blog/index.ts, so it is not published.
// Needs doctor review before going live. Sources: R64, R16, R11, R60 in verified-references.md.
// Rice is deliberately not covered: no verified source for it yet.

export const post: BlogPost = {
  slug: "milk-tea-coffee-and-ibs",
  title: "Milk, Tea, Coffee, Oats and Alcohol with IBS: What Is Safe?",
  metaTitle: "Milk, Tea, Coffee and Oats with IBS: What to Know",
  metaDescription:
    "Can you have milk, chai, coffee, oats or alcohol with IBS? What the NHS and research say about each, and a simple way to test your own limits.",
  excerpt:
    "The foods Indian households use every day, and what is known about each when you have IBS.",
  authorSlug: "dr-nishikant-dwivedi",
  category: "Diet",
  datePublished: "2026-12-15",
  dateModified: "2026-12-23",
  heroImage: {
    src: "/figures/milk-tea-coffee-and-ibs/milk-tea-coffee-and-ibs.webp",
    alt: "Milk, chai, coffee, oats and curd on a tray beside a food diary",
    width: 1200,
    height: 800,
  },
  faq: [
    {
      q: "Is milk bad for IBS?",
      a: "Not for everyone. Milk contains lactose, which many people digest poorly. If milk gives you gas, bloating or loose stools, it may be a trigger for you. Test it, do not assume.",
    },
    {
      q: "How much tea or coffee can I have with IBS?",
      a: "The NHS advises no more than 3 cups of tea, coffee or any other caffeinated drink a day.",
    },
    {
      q: "Is oats good for IBS?",
      a: "The NHS suggests eating oats, such as porridge, regularly to help with bloating, cramps and gas, and lists oats as a soluble fibre for IBS constipation.",
    },
    {
      q: "Can I drink alcohol with IBS?",
      a: "The NHS advises not drinking lots of alcohol or fizzy drinks. If alcohol sets off your symptoms, your own diary will show it.",
    },
    {
      q: "Is curd good for IBS?",
      a: "Curd is often tried because of its live bacteria, but probiotic evidence in IBS is of low certainty overall. See our probiotics guide and judge by how you feel.",
    },
  ],
  bodyMarkdown: `## Quick answer

**There is no single yes or no for IBS and everyday foods. The NHS says no one diet suits everyone.** Use its limits as a starting point and test each food yourself.

| Food or drink | What the sources say | How to approach it |
|---|---|---|
| Milk | Lactose is poorly digested by many people worldwide | Test it; keep a diary |
| Tea and coffee | NHS: no more than 3 cups a day of caffeinated drinks | Stay within 3 and see |
| Oats | NHS: eat regularly for bloating, cramps, gas; soluble fibre for constipation | Often a good start |
| Alcohol and fizzy drinks | NHS: do not drink lots | Keep low; watch your response |
| Fruit | NHS: no more than 3 portions (80 g each) a day | Spread through the day |
| Curd, probiotics | Low-certainty evidence overall | Try one product for a month |

## Milk and dairy

Lactose is a natural sugar in milk. A review of studies estimated that around [68% of people worldwide](https://pubmed.ncbi.nlm.nih.gov/28690131/) have lactose malabsorption, meaning they do not digest it fully. In some people that causes gas, bloating or loose stools, which look a lot like IBS.

That does not mean every person with IBS must stop milk. Some do fine with small amounts, and others feel better after cutting it. The way to find out is to test it, ideally with a dietitian: leave it out for a set period, then add a small amount back and watch what happens.

## Tea and coffee

Caffeinated drinks are among the things people with IBS are asked to limit. The [NHS](https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/treatment/) advises no more than 3 cups of tea, coffee or any other caffeinated drink a day. If you get diarrhoea or urgency after chai or coffee, try cutting down, or switch some cups to a herbal tea without caffeine.

Check what goes in the cup too. Sugar-free sweeteners containing sorbitol are best avoided in IBS, the NHS says.

## Oats

Oats are one of the few foods the NHS names directly for IBS: eat them regularly to help with bloating, cramps and gas. They are also on its list of soluble fibre for constipation, along with pulses, carrots, peeled potatoes and linseeds.

Build up slowly. A big jump in fibre can cause gas.

## Alcohol and fizzy drinks

The NHS tells people with IBS not to drink lots of alcohol or fizzy drinks. If you drink, keep it small and note how you feel the next day.

## Fruit

The NHS suggests no more than 3 portions of fresh fruit a day, with a portion being about 80 g. Spread them across the day instead of eating all at once.

## Curd, buttermilk and probiotics

People often reach for curd or buttermilk. A [large analysis of probiotic trials](https://pubmed.ncbi.nlm.nih.gov/37541528/) found possible benefit but low-certainty evidence overall, and the NHS suggests trying probiotics for a month. See [probiotics for IBS](/blogs/probiotics-for-ibs/) before spending money on products.

## How to test a food yourself

This follows the step-by-step approach used in [Monash University's low-FODMAP programme](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/), where foods are reintroduced one at a time:

1. Pick **one** food and keep everything else the same
2. Eat a normal portion daily for about **3 days**
3. Note symptoms each day in your diary
4. Wait for symptoms to settle before testing the next food

Do not remove many foods at once. The NHS advises seeing a GP if you need to avoid lots of different foods, as they can refer you to a dietitian.

## Related reading

- [IBS diet plan](/blogs/ibs-diet-plan/)
- [Worst foods for IBS](/blogs/worst-foods-for-ibs/)
- [Indian home remedies for IBS](/blogs/ibs-home-remedies/)
- [IBS mein kya khana chahiye (Hindi)](/blogs/ibs-me-kya-khana-chahiye/)

## Our approach

At IBS Clinic we help you test foods in an order that makes sense for your type of IBS. [Book a free IBS evaluation](/book-an-appointment/).`,
};
