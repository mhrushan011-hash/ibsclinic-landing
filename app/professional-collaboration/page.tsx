import type { Metadata } from "next";
import { PageSchema } from "@/components/page-schema";
import { SimpleHeader } from "@/components/simple-header";
import { SiteFooter } from "@/components/site-footer";
import { TrackedCta } from "@/components/tracked-cta";
import {
  COLLAB_CLOSING,
  COLLAB_CONSENT_NOTE,
  COLLAB_EQUATION,
  COLLAB_INTRO,
  COLLAB_PRINCIPLES,
  COLLAB_PRINCIPLES_INTRO,
  COLLAB_STEPS,
  COLLAB_SUPPORT,
  COLLAB_SUPPORT_INTRO,
  COLLAB_TAGLINE,
  COLLAB_WHO,
} from "@/lib/professional-collaboration";
import {
  ASSESSMENT_FORM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/nav";

const PAGE_PATH = "/professional-collaboration";
const PAGE_TITLE = "Professional Collaboration with IBS Clinic";
const PAGE_DESCRIPTION =
  "IBS Clinic works alongside dietitians, nutritionists and doctors to add gut-health support for patients with persistent digestive problems.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: `${PAGE_PATH}/` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    url: `${PAGE_PATH}/`,
  },
};

interface CtaPairProps {
  /** Where the pair sits on the page; becomes the dataLayer `source`. */
  source: string;
  /** Use the light secondary button on dark backgrounds. */
  onDark?: boolean;
}

/** The two page CTAs: Google Form assessment and WhatsApp with a specialist. */
function CtaPair({ source, onDark = false }: CtaPairProps) {
  return (
    <div className="collab-ctas mt-6 flex flex-wrap gap-3">
      <TrackedCta
        href={ASSESSMENT_FORM_URL}
        external
        event="assessment_form_click"
        source={source}
        className="btn-primary"
      >
        Start Your Gut Health Assessment
      </TrackedCta>
      <TrackedCta
        href={WHATSAPP_URL}
        external
        event="whatsapp_click"
        source={source}
        className={onDark ? "btn-secondary bg-white" : "btn-secondary"}
      >
        Speak to an IBS Specialist
      </TrackedCta>
    </div>
  );
}

export default function ProfessionalCollaborationPage() {
  return (
    <>
      <SimpleHeader />
      <PageSchema
        path={PAGE_PATH}
        name="Professional Collaboration with IBS Clinic"
        description={PAGE_DESCRIPTION}
        crumb="Professional collaboration"
      />
      <main className="bg-white">
        {/* HERO */}
        <section className="collab-hero bg-green-tint">
          <div className="container-page py-16 md:py-20">
            <p className="text-sm font-medium uppercase tracking-wide text-green">
              For healthcare professionals
            </p>
            <h1 className="mt-3 max-w-4xl font-heading text-h1 text-charcoal">
              Professional Collaboration with IBS Clinic
            </h1>
            <p className="mt-4 font-heading text-h3 text-green">
              Your Patient. Your Relationship. Our Additional Gut-Health Support.
            </p>
            <p className="mt-4 max-w-3xl text-lead text-charcoal-soft">
              We work alongside you, not in place of you.
            </p>
            <CtaPair source="collab_hero" />
          </div>
        </section>

        {/* INTRO */}
        <section className="collab-intro container-page py-16 md:py-20">
          <div className="max-w-3xl space-y-4 text-lead text-charcoal-soft">
            {COLLAB_INTRO.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* PRINCIPLES */}
        <section className="collab-principles bg-green-tint">
          <div className="container-page py-16 md:py-20">
            <div className="mb-10 max-w-prose">
              <h2 className="font-heading text-h2 text-charcoal">
                We Support Your Work. We Don&apos;t Replace It.
              </h2>
              <p className="mt-3 text-charcoal-soft">{COLLAB_PRINCIPLES_INTRO}</p>
            </div>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COLLAB_PRINCIPLES.map((p) => (
                <li key={p.title} className="card bg-white">
                  <h3 className="font-heading text-lg text-charcoal">{p.title}</h3>
                  <p className="mt-2 text-sm text-charcoal-soft">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* HOW WE CAN SUPPORT */}
        <section className="collab-support container-page py-16 md:py-20">
          <div className="max-w-prose">
            <h2 className="font-heading text-h2 text-charcoal">
              How Can IBS Clinic Support Your Patients?
            </h2>
            <p className="mt-3 text-charcoal-soft">{COLLAB_SUPPORT_INTRO}</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {COLLAB_SUPPORT.map((s) => (
              <li
                key={s}
                className="flex items-start gap-3 rounded-[16px] bg-gray-light p-4 text-charcoal"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green"
                  aria-hidden="true"
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CO-MANAGEMENT STEPS */}
        <section className="collab-steps bg-green-tint">
          <div className="container-page py-16 md:py-20">
            <h2 className="font-heading text-h2 text-charcoal">
              How Our Co-management Model Works
            </h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COLLAB_STEPS.map((s, i) => (
                <li key={s.title} className="card bg-white">
                  <p className="font-heading text-sm font-semibold uppercase tracking-wide text-green">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 font-heading text-lg text-charcoal">{s.title}</h3>
                  <p className="mt-2 text-sm text-charcoal-soft">{s.body}</p>
                </li>
              ))}
            </ol>
            <CtaPair source="collab_mid" />
          </div>
        </section>

        {/* WHO */}
        <section className="collab-who container-page py-16 md:py-20">
          <h2 className="font-heading text-h2 text-charcoal">Who Can Collaborate With Us?</h2>
          <p className="mt-3 max-w-prose text-charcoal-soft">
            We welcome professional collaboration with:
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {COLLAB_WHO.map((w) => (
              <li
                key={w}
                className="flex items-start gap-3 rounded-[16px] border border-gray-border p-4 text-charcoal"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green"
                  aria-hidden="true"
                />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CLOSING */}
        <section className="collab-closing bg-green-tint">
          <div className="container-page py-16 md:py-20">
            <h2 className="font-heading text-h2 text-charcoal">
              Let&apos;s Work Together for Better Patient Outcomes
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 text-lead text-charcoal-soft">
              {COLLAB_CLOSING.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-heading text-h3 text-green">{COLLAB_EQUATION}</p>
            <p className="mt-2 font-heading text-lg text-charcoal">{COLLAB_TAGLINE}</p>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="collab-cta container-page py-16 md:py-20">
          <div className="card mx-auto max-w-3xl bg-charcoal text-white">
            <h2 className="font-heading text-h2">Interested in Collaborating With IBS Clinic?</h2>
            <p className="mt-3 opacity-90">
              Discuss a complex case with our team or explore a professional collaboration.
            </p>
            <CtaPair source="collab_closing" onDark />
            <p className="mt-6 opacity-90">
              Call / WhatsApp:{" "}
              <a href={`tel:${PHONE_TEL}`} className="font-semibold text-white underline">
                {PHONE_DISPLAY}
              </a>
              <br />
              Website:{" "}
              <a href="https://www.ibsclinic.com" className="font-semibold text-white underline">
                www.ibsclinic.com
              </a>
            </p>
            <p className="mt-4 text-sm opacity-80">{COLLAB_CONSENT_NOTE}</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
