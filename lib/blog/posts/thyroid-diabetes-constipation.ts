import type { BlogPost } from "../types";

// DRAFT (N27, 2026-12-15). Not registered in lib/blog/index.ts, so it is not published.
// Needs doctor review before going live. Sources: R7, R10, R65, R66, R51 in verified-references.md.
// PCOS and bloating are deliberately not covered: no verified source yet.

export const post: BlogPost = {
  slug: "thyroid-diabetes-constipation",
  title: "Thyroid, Diabetes and Constipation: When It Is Not Just IBS",
  metaTitle: "Thyroid, Diabetes and Constipation: Is It Really IBS?",
  metaDescription:
    "Hypothyroidism and diabetes can slow the gut and cause constipation. How to tell when constipation may have a medical cause, and what to ask your doctor.",
  excerpt:
    "Constipation that does not respond to diet can have a medical cause. How thyroid and diabetes problems can affect your bowels.",
  authorSlug: "dr-nishikant-dwivedi",
  category: "IBS Basics",
  datePublished: "2026-12-15",
  dateModified: "2026-12-23",
  heroImage: {
    src: "/figures/thyroid-diabetes-constipation/thyroid-diabetes-constipation.webp",
    alt: "Doctor listening to a patient describe ongoing constipation",
    width: 1200,
    height: 800,
  },
  faq: [
    {
      q: "Can hypothyroidism cause constipation?",
      a: "Yes. A medical review of thyroid and gut problems notes that hypothyroidism frequently shows constipation, while hyperthyroidism commonly shows malabsorption and diarrhoea.",
    },
    {
      q: "Can diabetes cause constipation?",
      a: "Diabetes can affect the nerves that control the gut, which can slow movement through it. Constipation is one of several possible gut symptoms. Tell your doctor if bowel changes are new or persistent.",
    },
    {
      q: "Is my constipation IBS or a thyroid problem?",
      a: "You cannot tell from symptoms alone. IBS is diagnosed by a doctor after other causes are considered. If constipation is new, severe or not responding to treatment, ask whether other conditions should be checked.",
    },
    {
      q: "Can thyroid and IBS exist together?",
      a: "Yes, a person can have more than one condition. That is why a full assessment matters when symptoms do not respond as expected.",
    },
    {
      q: "Will treating the thyroid fix my constipation?",
      a: "It can improve gut symptoms caused by the thyroid problem, but this varies, and other causes of constipation may remain. Your doctor can guide you.",
    },
  ],
  bodyMarkdown: `## Quick answer

**Constipation is a symptom, not a disease, and it sometimes has a medical cause.** The [NIDDK](https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/definition-facts) says it may be a symptom of another medical problem. Under-active thyroid (hypothyroidism) and diabetes are two conditions linked with gut problems.

| Condition | How it can affect the gut | What to do |
|---|---|---|
| Hypothyroidism | Slows gut movement; constipation is frequent | Ask your doctor about thyroid testing if you have other signs |
| Hyperthyroidism | Linked with diarrhoea and malabsorption | Same |
| Diabetes | Can affect the nerves that control the gut | Tell your doctor about new bowel changes |
| IBS | Can occur alongside either | Get a full assessment |

## Thyroid and the gut

A [review of thyroid disorders and gut movement](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129086/) states that hyperthyroidism commonly shows malabsorption and diarrhoea, while **hypothyroidism frequently shows constipation**. It also notes that thyroid disease can be missed when its usual signs are mild, borderline or hidden, and that gut-movement problems should prompt a careful look for an underlying thyroid disorder.

The review lists other features of an under-active thyroid, including pallor, dry thick skin and not tolerating cold. The NHS also advises seeing a GP if you are constipated and tired all the time. If you notice these along with constipation, mention them to your doctor. Only a blood test can confirm a thyroid problem.

## Diabetes and the gut

Diabetes can damage the nerves that control the gut, called autonomic nerves. A [medical review of gut autonomic dysfunction](https://www.mdpi.com/2077-0383/10/7/1392) covers diabetes among the conditions that can slow or disturb movement through the digestive tract. Constipation is one of the symptoms this can produce.

If you have diabetes and your bowel habit has changed, tell your doctor. Do not assume it is IBS or your diet.

## Why this matters for IBS

IBS is a long-term gut condition diagnosed by symptoms after other causes are considered. [NICE guidance](https://www.nice.org.uk/guidance/cg61/chapter/Recommendations) lists the tests a doctor should do first, such as a full blood count, inflammatory markers and a coeliac blood test. Thyroid tests are not required to confirm IBS, but your doctor may still check them if there is a reason to.

So if you have been told you have IBS-C but treatment does not work, it is fair to ask: "Could something else be contributing?" Read [how IBS is diagnosed](/blogs/ibs-test-and-diagnosis/).

## What to ask your doctor

- Should my thyroid or blood sugar be checked?
- Could any of my medicines or supplements be causing constipation? (The NIDDK says certain medicines and supplements can.)
- Is a [pelvic floor problem](/pelvic-floor-dysfunction/) possible if I feel I cannot empty fully?
- What changes should I make to diet, fluids and activity in the meantime?

## What helps in the meantime

The NHS says constipation often improves with simple changes, and it is safe to try these in most people:

1. Increase fibre gradually and drink enough fluid
2. Keep a regular toilet routine and rest your feet on a low stool
3. Stay active
4. Speak to a pharmacist about a short-term laxative if needed

Follow the advice of your own doctor if you have thyroid disease or diabetes, as medicines and diet may need to be adjusted. See [Kabz ka ilaj](/blogs/kabz-ka-ilaj/) and [IBS with constipation](/blogs/ibs-constipation/).

## When to see a doctor soon

See a GP if you have:

- blood in your stool
- weight loss you did not intend
- constipation with tiredness all the time
- a sudden change in your bowel habit
- regular bloating or tummy pain
- constipation that is not improving with treatment

## Our approach

At IBS Clinic we look at the whole picture, including conditions that may sit alongside IBS, and we tell you when something needs a doctor or a test. [Book a free IBS evaluation](/book-an-appointment/).`,
};
