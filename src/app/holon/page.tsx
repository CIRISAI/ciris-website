// The frame announcement (/holon, issue #51), English. Copy moves to the
// holonPage dictionary when the page is translated.
// Every number is in the Holon record (OBJECT.md "The frame's own walk",
// PREDICTIONS.md, conformance/omega/FRAME_JOIN1_RESULTS.md, conformance/unify/
// RUNNING1_RESULTS.md and TRIPLET_C1_RESULTS.md); the page states them
// and links there. Wording follows the corrected plain-English source page,
// docs/frame/index.html in CIRISHolon.

import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { ogImages } from "@/lib/seo";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";

const IO = "https://cirisai.github.io/CIRISHolon";
const ANNOUNCEMENT = `${IO}/frame/`;
const LADDER = `${IO}/ladder/`;
const REPO = "https://github.com/CIRISAI/CIRISHolon";
const BLOB = `${REPO}/blob/main`;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const p = {
  "ogTitle": "The frame: matter and the horizon from one number",
  "ogDescription": "Holon, a CIRIS project, puts forward a candidate grand unified theory. One count of frames ties together where the extra matter in the universe was made and the size of the visible universe. The predictions were written down before they were run, and the open problems are stated.",
  "kicker": "Holon · 2 December 2026",
  "title": "The frame: matter and the horizon from one number",
  "lede": "Holon tests one idea. The universe moves forward in tiny steps, called frames. In each frame, things travel and then they are read. The order of those two steps leaves a mark that can be worked out with a calculation. We wrote down what we expected first. Then we ran the model.",
  "playLabel": "Explore the theory in your browser",
  "playSub": "A live simulation, from one cell to the edge of the universe. Nothing to install.",
  "pictureAlt": "A triangle of lit squares spreading across a dark grid: one walk on the frame's grid of cells, drawn by the engine.",
  "readLabel": "Read the full announcement",
  "foundLabel": "What it found",
  "row1Title": "Where the extra matter was made",
  "row1Body": "Predicted at 1.25–1.85 × 10¹⁶ GeV. That is the energy where the three forces become one, if their partner particles weigh 0.5 to 1.7 TeV.",
  "row2Title": "The size of the visible universe",
  "row2Body": "Predicted at 1.98 × 10⁶¹ cells. Measured at 1.03 × 10⁶¹ cells, inside the factor of two set beforehand.",
  "foundBody": "One number ties the two results together. It is the number of frames in one Hubble time, which is a length of time set by how fast the universe grows. The first result answers an old question: why is there any matter at all? The second result gives the strength of dark energy. Dark energy is what makes the universe grow faster and faster.",
  "inputsBody": "That number is not the only thing that goes in. The calculation also uses about twenty measured values, such as how much matter is left over, how fast the universe grows today, and the strengths of the three forces. Across the range of one of them, the answer for the size of the universe runs from 0.8 to 4.5 times the measured size.",
  "theoryLabel": "The bigger theory it points to",
  "theoryP1": "Three forces act on the smallest particles. Physicists have long looked for one theory that joins them, called a grand unified theory. Our model lands on one that is already known. It has one extra direction of space, with a wall at each end.",
  "theoryP2": "The wall does a job that would otherwise need a new particle, and that particle would make protons fall apart too fast. The measured strengths of the three forces say where the wall sits. This works for 3,649 of the 3,851 versions of the model that passed the earlier scan. Our version also needs fewer levels of heavy particles than the published versions.",
  "theoryP3": "If matter sits on the far wall, the proton is safe at the first level of the sums. Physicists call that level “tree level”. If matter sits on the near wall, the proton breaks apart after about 2 to 3 × 10³⁴ years, which is right at today's limit.",
  "candidate": "We put this forward as a candidate grand unified theory.",
  "failTitle": "How it can fail.",
  "failBody": "Neutrinos are very light particles, and there are three kinds. The theory needs their masses in the order called “normal”, adding up to 61 meV. It needs partner particles for the known particles, weighing 0.5 to 1.7 TeV. And it needs dark energy that never changes. Experiments running now check all three. If they find something else, the theory is wrong.",
  "openLabel": "Open problems",
  "open1Title": "The speed of light.",
  "open1Body": "On a fixed grid, particles that interact slow down a little. Our own calculation finds that the slowing is far larger than experiments allow, and the partner particles make it worse, not better. What restores the speed is not yet known. This is the model's most serious gap.",
  "open2Title": "Dark energy.",
  "open2Body": "The frame says it never changes. Recent sky surveys lean toward dark energy that weakens. If that holds up, the frame is wrong here.",
  "open3Title": "The proton.",
  "open3Body": "It has been checked only at the first level of the sums.",
  "deeperLabel": "Go deeper",
  "deeperBody": "Two pages list everything the frame predicts, at two levels of detail.",
  "deeperPlain": "Predictions, in plain words",
  "deeperSci": "For scientists",
  "shouldersLabel": "On whose shoulders",
  "shouldersP1": "This work stands on the findings of recent research groups. Again and again the engine arrived at a result that another group had already shown, without being told the answer. Each one is credited by name in the record.",
  "shouldersP2": "It also stands on the shoulders of giants. Georgi and Glashow, and Pati and Salam, gave us unification itself. Kawamura, Hall and Nomura, and Dermíšek and Mafi gave us the wall. Lee, Raby, Ratz, Ross, Schieren, Schmidt-Hoberg and Vaudrevange gave us the symmetry that protects the proton.",
  "isLabel": "What this is, and is not",
  "isBody": "Every prediction was put in the public record before its run. Some were changed after a first result, and each change is dated. The misses are in the same record as the hits. This is one model, and it is worked out to one level of detail. The result about the proton is only checked at the first level of the sums. Nobody outside the project has reviewed it yet. We are asking for that review.",
  "recordLead": "The record:",
  "record1": "the frame's own walk",
  "record2": "the fifteen predictions",
  "record3": "the wall and the proton",
  "repoLabel": "Engine and record",
  "bannerStrong": "The frame: matter and the horizon from one number.",
  "bannerBody": "A candidate grand unified theory, written down before it was run.",
  "bannerCta": "Read the announcement"
} as const;

export const metadata: Metadata = {
  title: p.ogTitle,
  description: p.ogDescription,
  alternates: { canonical: "/holon" },
  openGraph: {
    type: "article",
    title: p.ogTitle,
    description: p.ogDescription,
    url: "/holon",
    siteName: "CIRIS",
    locale: "en_US",
    images: ogImages("/holon", "en", p.ogTitle),
  },
  twitter: {
    card: "summary_large_image",
    title: p.ogTitle,
    description: p.ogDescription,
    images: [{ url: ogImages("/holon", "en", p.ogTitle)[0].url, alt: p.ogTitle }],
  },
};

export default function HolonPage() {
  const t = getDictionary("en");
  const locale = "en";

  return (
    <PageShell
      nav={t.homeHero}
      locale={locale}
      accent="violet"
      kicker={p.kicker}
      title={p.title}
      lede={p.lede}
      backHref="/"
      backLabel={t.pathsCommon.back}
    >
      {/* The live engine: a still it drew, with a play mark, opening the simulation. */}
      <section className={s.section}>
        <a
          href={LADDER}
          {...ext}
          style={{ position: "relative", display: "block", borderRadius: 12, overflow: "hidden" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/holon/walk.png"
            alt={p.pictureAlt}
            width={1200}
            height={630}
            style={{ display: "block", width: "100%", height: "auto" }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              margin: "auto",
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "rgba(124, 92, 230, 0.92)",
              color: "#fff",
              display: "grid",
              placeItems: "center",
              fontSize: 30,
              paddingLeft: 5,
              boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
            }}
          >
            ▶
          </span>
        </a>
        <div className={s.ctaRow} style={{ marginTop: 16 }}>
          <a href={LADDER} className={`${s.btn} ${s.btnP}`} {...ext}>
            ▶ {p.playLabel}
          </a>
          <a href={ANNOUNCEMENT} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.readLabel}
          </a>
        </div>
        <p className={s.footnote}>{p.playSub}</p>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>{p.foundLabel}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.row1Title}</h3>
            <p>{p.row1Body}</p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.row2Title}</h3>
            <p>{p.row2Body}</p>
          </div>
        </div>
        <p className={s.paragraph}>{p.foundBody}</p>
        <p className={s.paragraph}>{p.inputsBody}</p>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>{p.theoryLabel}</p>
        <p className={s.paragraph}>{p.theoryP1}</p>
        <p className={s.paragraph}>{p.theoryP2}</p>
        <p className={s.paragraph}>{p.theoryP3}</p>
        <p className={s.paragraph}>{p.candidate}</p>
        <div className={s.callout}>
          <p className={s.paragraph}>
            <b>{p.failTitle}</b> {p.failBody}
          </p>
        </div>
      </section>

      {/* The model's known gaps, stated on the page (from the corrected source page). */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.openLabel}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{p.open1Title}</h3>
            <p>{p.open1Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open2Title}</h3>
            <p>{p.open2Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open3Title}</h3>
            <p>{p.open3Body}</p>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>{p.deeperLabel}</p>
        <p className={s.paragraph}>{p.deeperBody}</p>
        <div className={s.ctaRow}>
          <a href={`${LADDER}predictions.html`} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.deeperPlain}
          </a>
          <a href={`${LADDER}scientists.html`} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.deeperSci}
          </a>
        </div>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>{p.shouldersLabel}</p>
        <p className={s.paragraph}>{p.shouldersP1}</p>
        <p className={s.paragraph}>{p.shouldersP2}</p>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>{p.isLabel}</p>
        <p className={s.paragraph}>{p.isBody}</p>
        <p className={s.footnote}>
          {p.recordLead}{" "}
          <a href={`${BLOB}/OBJECT.md#the-frames-own-walk-the-measured-result`} {...ext}>
            {p.record1}
          </a>
          {", "}
          <a href={`${BLOB}/PREDICTIONS.md`} {...ext}>
            {p.record2}
          </a>
          {", "}
          <a href={`${BLOB}/conformance/unify/TRIPLET_C1_RESULTS.md`} {...ext}>
            {p.record3}
          </a>
          .
        </p>
      </section>

      <section className={s.cta}>
        <div className={s.ctaRow}>
          <a href={LADDER} className={`${s.btn} ${s.btnP}`} {...ext}>
            ▶ {p.playLabel}
          </a>
          <a href={ANNOUNCEMENT} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.readLabel}
          </a>
          <a href={REPO} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.repoLabel}
          </a>
        </div>
      </section>
    </PageShell>
  );
}
