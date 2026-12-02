// /holon: the frame announcement (issue #51), English only for now. Every number
// here is in the Holon record (OBJECT.md "The frame's own walk: the measured
// result", conformance/omega/FRAME_JOIN1_RESULTS.md, conformance/unify/
// TRIPLET_C1_RESULTS.md); the page states them and links there, nothing more.
// Wording follows the source page, docs/frame/index.html in CIRISHolon.

import type { Metadata } from "next";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";
import { getDictionary } from "@/i18n/dictionaries";
import { ogImages } from "@/lib/seo";

const ANNOUNCEMENT = "https://cirisai.github.io/CIRISHolon/frame/";
const LADDER = "https://cirisai.github.io/CIRISHolon/ladder/";
const REPO = "https://github.com/CIRISAI/CIRISHolon";
const BLOB = `${REPO}/blob/main`;

const TITLE = "The frame: matter and the horizon from one number";
const DESCRIPTION =
  "Holon, a CIRIS project, puts forward a candidate grand unified theory: one count of frames gives the matter excess at the unification scale and the size of the cosmic horizon. Every prediction was staked before its run.";

export const metadata: Metadata = {
  title: `${TITLE} | Holon`,
  description: DESCRIPTION,
  alternates: { canonical: "/holon" },
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    url: "/holon",
    siteName: "CIRIS",
    locale: "en_US",
    images: ogImages("/holon", "en", TITLE),
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: ogImages("/holon", "en", TITLE)[0].url, alt: TITLE }],
  },
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function HolonPage() {
  const t = getDictionary("en");
  return (
    <PageShell
      nav={t.homeHero}
      locale="en"
      accent="violet"
      kicker="Holon · 2 December 2026"
      title={TITLE}
      lede="Holon tests one idea: the universe advances in frames, and the order of reading and evolving within a frame leaves a trace that can be calculated. We wrote the predictions down first, then ran them."
      backHref="/"
      backLabel={t.pathsCommon.back}
    >
      {/* The live engine, up front beside the announcement. */}
      <section className={s.cta}>
        <div className={s.ctaRow}>
          <a href={LADDER} className={`${s.btn} ${s.btnP}`} {...ext}>
            ▶ Explore the theory in your browser
          </a>
          <a href={ANNOUNCEMENT} className={`${s.btn} ${s.btnS}`} {...ext}>
            Read the full announcement
          </a>
        </div>
        <p className={s.footnote}>
          A live simulation, from one cell to the edge of the universe. Nothing to install.
        </p>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>What the frame gives</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>Where matter wins over antimatter</h3>
            <p>
              Predicted at <b>1.25–1.85 × 10¹⁶ GeV</b>: the scale where the three forces unify.
            </p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>The size of the cosmic horizon</h3>
            <p>
              Predicted <b>0.9–1.9 × 10⁶¹</b> cells, from the same frame counts. Measured{" "}
              <b>1.03 × 10⁶¹</b>.
            </p>
          </div>
        </div>
        <p className={s.paragraph}>
          One number, the count of frames in a Hubble time, sets both. The first is the long-standing
          question of why there is matter at all. The second is the scale of dark energy.
        </p>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>The unified theory it selects</p>
        <p className={s.paragraph}>
          The model lands on a known construction, with a shorter tower of states than the published
          versions: unification in five dimensions, with a boundary in place of the particle that
          would otherwise make the proton decay too fast. In it the proton is stable at tree level.
        </p>
        <p className={s.paragraph}>We put this forward as a candidate grand unified theory.</p>
        <div className={s.callout}>
          <p className={s.paragraph}>
            <b>How it can fail.</b> It needs normal neutrino ordering, a lightest neutrino of 2.24 meV,
            and neutrino masses that sum to 61 meV.
          </p>
        </div>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>On whose shoulders</p>
        <p className={s.paragraph}>
          It stands on the convergent findings of recent programmes, each credited by name in the
          record, and on the shoulders of giants: Georgi and Glashow, Pati and Salam, Kawamura, Hall
          and Nomura, Dermíšek and Mafi, and Lee, Raby, Ratz and colleagues.
        </p>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>What this is, and is not</p>
        <p className={s.paragraph}>
          Every prediction was committed to the public record before its run, and the misses are in
          the same record as the hits. It is one model at one level of approximation, and it has not
          been reviewed outside the project. We are asking for that review.
        </p>
        <p className={s.footnote}>
          The record:{" "}
          <a href={`${BLOB}/OBJECT.md#the-frames-own-walk-the-measured-result`} {...ext}>
            the frame&apos;s own walk
          </a>
          ,{" "}
          <a href={`${BLOB}/conformance/omega/FRAME_JOIN1_RESULTS.md`} {...ext}>
            the neutrino prediction
          </a>
          ,{" "}
          <a href={`${BLOB}/conformance/unify/TRIPLET_C1_RESULTS.md`} {...ext}>
            the unified theory and the proton
          </a>
          .
        </p>
      </section>

      <section className={s.cta}>
        <div className={s.ctaRow}>
          <a href={LADDER} className={`${s.btn} ${s.btnP}`} {...ext}>
            ▶ Explore the theory in your browser
          </a>
          <a href={ANNOUNCEMENT} className={`${s.btn} ${s.btnS}`} {...ext}>
            Read the full announcement
          </a>
          <a href={REPO} className={`${s.btn} ${s.btnS}`} {...ext}>
            Engine and record
          </a>
        </div>
      </section>
    </PageShell>
  );
}
