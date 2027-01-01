import type { BlogPost } from "./types";
import { post as post_what_is_ibs } from "./posts/what-is-ibs";
import { post as post_types_of_ibs } from "./posts/types-of-ibs";
import { post as post_ibs_symptoms } from "./posts/ibs-symptoms";
import { post as post_medicine_for_ibs } from "./posts/medicine-for-ibs";
import { post as post_ibs_treatment_guide } from "./posts/ibs-treatment-guide";
import { post as post_ibd_vs_ibs } from "./posts/ibd-vs-ibs";
import { post as post_ibs_ayurvedic_treatment } from "./posts/ibs-ayurvedic-treatment";
import { post as post_ibs_home_remedies } from "./posts/ibs-home-remedies";
import { post as post_ibs_diet_plan } from "./posts/ibs-diet-plan";
import { post as post_worst_foods_for_ibs } from "./posts/worst-foods-for-ibs";
import { post as post_process_of_digestion } from "./posts/process-of-digestion";
import { post as post_ibs_diarrhea } from "./posts/ibs-diarrhea";
import { post as post_ibs_constipation } from "./posts/ibs-constipation";
import { post as post_isabgol_for_ibs } from "./posts/isabgol-for-ibs";
import { post as post_yoga_for_ibs_and_constipation } from "./posts/yoga-for-ibs-and-constipation";
import { post as post_ibs_kya_hai } from "./posts/ibs-kya-hai";
import { post as post_sibo_symptoms } from "./posts/sibo-symptoms";
import { post as post_stress_and_ibs } from "./posts/stress-and-ibs";
import { post as post_ibs_causes } from "./posts/ibs-causes";
import { post as post_ibs_symptoms_in_women } from "./posts/ibs-symptoms-in-women";
import { post as post_ibs_test_and_diagnosis } from "./posts/ibs-test-and-diagnosis";
import { post as post_kabz_ka_ilaj } from "./posts/kabz-ka-ilaj";
import { post as post_gas_pain_in_chest } from "./posts/gas-pain-in-chest";
import { post as post_pet_mein_gas } from "./posts/pet-mein-gas-ka-ilaj";
import { post as post_probiotics } from "./posts/probiotics-for-ibs";
import { post as post_banana_papaya } from "./posts/banana-and-papaya-for-constipation";
import { post as post_curable } from "./posts/is-ibs-curable";
import { post as post_dangerous } from "./posts/is-ibs-dangerous";
import { post as post_pain_location } from "./posts/ibs-pain-location";
import { post as post_pelvic_floor } from "./posts/pelvic-floor-dysfunction-symptoms";
import { post as post_triphala } from "./posts/triphala-for-ibs";
import { post as post_warm_water_ghee } from "./posts/warm-water-and-ghee-for-constipation";
import { post as post_ibs_me_kya_khana } from "./posts/ibs-me-kya-khana-chahiye";
import { post as post_constipation_on_diet } from "./posts/constipation-on-diet";
import { post as post_ibs_flare_up } from "./posts/ibs-flare-up";
import { post as post_milk_tea_coffee } from "./posts/milk-tea-coffee-and-ibs";
import { post as post_ibs_ka_ilaj } from "./posts/ibs-ka-ilaj";
import { post as post_thyroid_diabetes } from "./posts/thyroid-diabetes-constipation";
import { post as post_ibs_weight_loss } from "./posts/ibs-and-weight-loss";
import { post as post_constipation_elderly } from "./posts/constipation-in-elderly";

export type { BlogPost, BlogFaq, BlogImage } from "./types";

const ALL_POSTS: ReadonlyArray<BlogPost> = [
  post_what_is_ibs,
  post_types_of_ibs,
  post_ibs_symptoms,
  post_medicine_for_ibs,
  post_ibs_treatment_guide,
  post_ibd_vs_ibs,
  post_ibs_ayurvedic_treatment,
  post_ibs_home_remedies,
  post_ibs_diet_plan,
  post_worst_foods_for_ibs,
  post_process_of_digestion,
  post_ibs_diarrhea,
  post_ibs_constipation,
  post_isabgol_for_ibs,
  post_yoga_for_ibs_and_constipation,
  post_ibs_kya_hai,
  post_sibo_symptoms,
  post_stress_and_ibs,
  post_ibs_causes,
  post_ibs_symptoms_in_women,
  post_ibs_test_and_diagnosis,
  post_kabz_ka_ilaj,
  post_gas_pain_in_chest,
  post_pet_mein_gas,
  post_probiotics,
  post_banana_papaya,
  post_curable,
  post_dangerous,
  post_pain_location,
  post_pelvic_floor,
  post_triphala,
  post_warm_water_ghee,
  post_ibs_me_kya_khana,
  post_constipation_on_diet,
  post_ibs_flare_up,
  post_milk_tea_coffee,
  post_ibs_ka_ilaj,
  post_thyroid_diabetes,
  post_ibs_weight_loss,
  post_constipation_elderly,
];

export const BLOG_POSTS: Readonly<Record<string, BlogPost>> = Object.fromEntries(
  ALL_POSTS.map((p) => [p.slug, p]),
);

export const BLOG_SLUGS: ReadonlyArray<string> = ALL_POSTS.map((p) => p.slug);

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS[slug];
}

export function getAllPosts(): ReadonlyArray<BlogPost> {
  return [...ALL_POSTS].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished),
  );
}

export function getPostsByAuthor(authorSlug: string): ReadonlyArray<BlogPost> {
  return getAllPosts().filter((p) => p.authorSlug === authorSlug);
}

export function getRelatedPosts(slug: string, count: number): ReadonlyArray<BlogPost> {
  const current = BLOG_POSTS[slug];
  const others = getAllPosts().filter((p) => p.slug !== slug);
  if (!current) return others.slice(0, count);
  const sameCategory = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, count);
}

export function readingTimeMins(post: BlogPost): number {
  const words = post.bodyMarkdown.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
