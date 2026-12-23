import type { BlogPost } from "../types";

// DRAFT (N25, 2026-12-15). Not registered in lib/blog/index.ts, so it is not published.
// Needs doctor review before going live (red-flag content). Sources: R67, R65, R58, R22, R23, R64 in verified-references.md.
// Weight-gain advice is deliberately limited to "see a dietitian": no verified source for specific advice.

export const post: BlogPost = {
  slug: "ibs-and-weight-loss",
  title: "Does IBS Cause Weight Loss? When Weight Loss Is a Red Flag",
  metaTitle: "Does IBS Cause Weight Loss? Red Flags to Know",
  metaDescription:
    "Weight loss is not a typical IBS symptom. Why unexplained weight loss needs a doctor, why some people lose weight by avoiding food, and what to do next.",
  excerpt:
    "Losing weight without trying is not a normal part of IBS. Here is why it matters and what to do about it.",
  authorSlug: "dr-nishikant-dwivedi",
  category: "Symptoms",
  datePublished: "2026-12-15",
  dateModified: "2026-12-23",
  heroImage: {
    src: "/figures/ibs-and-weight-loss/ibs-and-weight-loss.webp",
    alt: "Person and dietitian reviewing a food diary together",
    width: 1200,
    height: 800,
  },
  faq: [
    {
      q: "Does IBS cause weight loss?",
      a: "Weight loss is not on the NHS list of IBS symptoms. The NHS lists losing a lot of weight for no reason among the signs that need urgent medical advice because they could point to something more serious.",
    },
    {
      q: "I have IBS and I am losing weight. Is that normal?",
      a: "Do not assume it is. See a doctor, especially if you are not trying to lose weight. Eating less because food triggers pain or diarrhoea can reduce weight, but that should also be discussed with a doctor or dietitian.",
    },
    {
      q: "How much weight loss is a warning sign?",
      a: "The NHS says to seek urgent advice for a lot of weight loss for no reason, and to see a GP if you have lost weight without trying. If in doubt, get checked.",
    },
    {
      q: "Can IBS turn into cancer?",
      a: "According to Mayo Clinic, IBS does not change bowel tissue or increase the risk of colorectal cancer. But other conditions can look like IBS, which is why red flags need checking.",
    },
    {
      q: "What should I do if I am avoiding many foods because of IBS?",
      a: "The NHS advises seeing a GP if you need to avoid lots of different foods, as they may refer you to a dietitian or specialist.",
    },
  ],
  bodyMarkdown: `## Quick answer

**Weight loss is not a typical symptom of IBS, and losing weight without trying should be checked by a doctor.** The [NHS](https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/symptoms/) lists "lost a lot of weight for no reason" among the signs that need urgent advice, because they could be signs of something more serious.

| Situation | What it may mean | What to do |
|---|---|---|
| Weight loss without trying | Needs a medical check | See a doctor promptly |
| Weight loss with blood in stool | Needs urgent assessment | Get urgent medical help |
| Weight loss because you eat much less to avoid pain | Food fear or restriction | See a doctor or dietitian |
| Stable weight with typical IBS symptoms | Usual pattern | Follow your plan; keep monitoring |

## What IBS usually does and does not do

The NHS lists the usual IBS symptoms: tummy pain, bloating, diarrhoea, constipation, and other symptoms such as wind, tiredness, nausea, backache, bladder problems and pelvic pain. [Unplanned weight loss is not among them](https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/symptoms/).

Mayo Clinic says IBS [does not change bowel tissue or increase the risk of colorectal cancer](https://www.mayoclinic.org/diseases-conditions/irritable-bowel-syndrome/symptoms-causes/syc-20360016). IBS is a disorder of how the gut works, not damage to it.

## Why weight loss still happens in some people with IBS

A person can lose weight for reasons that are not the IBS itself:

- **Eating less** to avoid pain, bloating or diarrhoea
- **Cutting out many foods** after reading lists online
- **Another condition** that was missed or is present alongside IBS

The NHS says to see a GP if you need to avoid lots of different foods to control IBS, as they can refer you to a dietitian or specialist. Do not keep narrowing your diet alone.

## Red flags: do not call it "just IBS"

Ask for an urgent GP appointment or call NHS 111 (in India, see a doctor or hospital promptly) if you have:

- lost a lot of weight for no reason
- bleeding from your bottom, or bloody diarrhoea
- a hard lump or swelling in your tummy
- shortness of breath, noticeable heartbeats and paler skin than usual

The [NHS bowel cancer symptoms page](https://www.nhs.uk/conditions/bowel-cancer/symptoms/) also lists blood in poo and unexplained weight loss among bowel cancer symptoms. These signs can have several causes, which is exactly why they need to be checked.

Also see a GP if you are constipated and have lost weight without trying, [says the NHS](https://www.nhs.uk/conditions/constipation/).

Read the full list in [is IBS dangerous?](/blogs/is-ibs-dangerous/).

## What a doctor may do

There is no single test for IBS. A doctor looks at your symptoms and may arrange tests to rule out other causes, such as blood tests for coeliac disease and inflammation. See [how IBS is diagnosed](/blogs/ibs-test-and-diagnosis/).

## If you want to gain weight with IBS

If you are eating less out of fear of symptoms, a dietitian can help build a plan that is safe for your type of IBS. We do not give calorie targets here, since needs are personal. Start by keeping a [food and symptom diary](/blogs/ibs-diet-plan/) and share it with your doctor.

## Our approach

At IBS Clinic, a change in weight is one of the first things we ask about, because it decides whether IBS is the right label. [Book a free IBS evaluation](/book-an-appointment/).`,
};
