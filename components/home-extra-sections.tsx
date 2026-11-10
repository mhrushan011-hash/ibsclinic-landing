import Link from "next/link";
import { TrackedCta } from "@/components/tracked-cta";
import {
  GUT_FACTORS,
  GUT_FACTORS_INTRO,
  IBS_TYPES_NOTE,
  METABOLIC_CARDS,
  METABOLIC_INTRO,
  METABOLIC_NOTE,
  PROFESSIONALS_BODY,
  PROFESSIONALS_EYEBROW,
  PROFESSIONALS_TITLE,
  type FactorCard,
} from "@/lib/home-content";
import { COLLABORATION_HREF, WHATSAPP_URL } from "@/lib/nav";

interface FactorGridProps {
  cards: ReadonlyArray<FactorCard>;
  /** "six" wraps to 2 then 3 columns; "three" sits in one row from tablet up. */
  layout: "six" | "three";
}

function FactorGrid({ cards, layout }: FactorGridProps) {
  const cols = layout === "six" ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-3";
  return (
    <ul className={`grid gap-6 ${cols}`}>
      {cards.map((c) => (
        <li key={c.title} className="card bg-white">
          <h3 className="font-heading text-lg text-charcoal">{c.title}</h3>
          <p className="mt-2 text-sm text-charcoal-soft">{c.body}</p>
          {c.href && c.linkLabel ? (
            <p className="mt-3 text-sm">
              <Link href={c.href}>{c.linkLabel} →</Link>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** Six contributing factors plus the IBS-C/D/M note. */
export function GutFactorsSection() {
  return (
    <section className="home-gut-factors bg-white">
      <div className="container-page py-16 md:py-20">
        <div className="mb-10 max-w-prose">
          <h2 className="text-h2">Understanding your gut beyond IBS</h2>
          <p className="mt-3 text-charcoal-soft">{GUT_FACTORS_INTRO}</p>
        </div>
        <FactorGrid cards={GUT_FACTORS} layout="six" />
        <p className="mt-8 max-w-3xl text-charcoal-soft">
          {IBS_TYPES_NOTE} <Link href="/blogs/types-of-ibs/">Read about the types of IBS →</Link>
        </p>
      </div>
    </section>
  );
}

/** PCOS, thyroid and weight cards. */
export function MetabolicSection() {
  return (
    <section className="home-metabolic bg-green-tint">
      <div className="container-page py-16 md:py-20">
        <div className="mb-10 max-w-prose">
          <h2 className="text-h2">When digestive problems occur alongside other health challenges</h2>
          <p className="mt-3 text-charcoal-soft">{METABOLIC_INTRO}</p>
        </div>
        <FactorGrid cards={METABOLIC_CARDS} layout="three" />
        <p className="mt-8 max-w-3xl text-charcoal-soft">
          {METABOLIC_NOTE}{" "}
          <Link href="/ibs-and-metabolic-health/">Read about IBS, thyroid, PCOS and diabetes →</Link>
        </p>
      </div>
    </section>
  );
}

/** Strip that points dietitians and doctors to the collaboration page. */
export function ProfessionalsStrip() {
  return (
    <section className="home-professionals bg-green-tint">
      <div className="container-page py-16 md:py-20">
        <div className="card mx-auto max-w-4xl bg-white">
          <p className="text-sm font-medium uppercase tracking-wide text-green">
            {PROFESSIONALS_EYEBROW}
          </p>
          <h2 className="mt-3 text-h2">{PROFESSIONALS_TITLE}</h2>
          <p className="mt-4 text-charcoal-soft">{PROFESSIONALS_BODY}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={COLLABORATION_HREF} className="btn-primary">
              Professional collaboration →
            </Link>
            <TrackedCta
              href={WHATSAPP_URL}
              external
              event="whatsapp_click"
              source="home_professionals"
              className="btn-secondary"
            >
              Speak to an IBS Specialist
            </TrackedCta>
          </div>
        </div>
      </div>
    </section>
  );
}
