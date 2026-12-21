// The frame announcement (/holon, issue #51), from the holonPage dictionary.
// Every number is in the Holon record (OBJECT.md "The frame's own walk",
// PREDICTIONS.md, conformance/omega/FRAME_JOIN1_RESULTS.md, conformance/unify/
// RUNNING1_RESULTS.md and TRIPLET_C1_RESULTS.md); the page states them
// and links there. Wording follows the corrected plain-English source page,
// docs/frame/index.html in CIRISHolon.

import type { Dictionary } from "@/i18n/dictionaries";
import HolonPlayer from "@/app/components/HolonPlayer";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";
import table from "@/app/components/compare-v2.module.css";

const IO = "https://cirisai.github.io/CIRISHolon";
const ANNOUNCEMENT = `${IO}/frame/`;
const LADDER = `${IO}/ladder/`;
const BREAK = `${IO}/frame/break.html`;
const REPO = "https://github.com/CIRISAI/CIRISHolon";
const BLOB = `${REPO}/blob/main`;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

// The papers the shoulders paragraph names, in its order. Each checked
// against INSPIRE and Crossref; the record cites the arXiv ones in STANCE.md
// and TRIPLET_C1_RESULTS.md.
const PAPERS: { cite: string; href: string }[] = [
  { cite: "H. Georgi, S. L. Glashow, Phys. Rev. Lett. 32, 438 (1974)", href: "https://doi.org/10.1103/PhysRevLett.32.438" },
  { cite: "J. C. Pati, A. Salam, Phys. Rev. D 10, 275 (1974)", href: "https://doi.org/10.1103/PhysRevD.10.275" },
  { cite: "Y. Kawamura, Prog. Theor. Phys. 105, 999 (2001), arXiv:hep-ph/0012125", href: "https://arxiv.org/abs/hep-ph/0012125" },
  { cite: "L. J. Hall, Y. Nomura, Phys. Rev. D 64, 055003 (2001), arXiv:hep-ph/0103125", href: "https://arxiv.org/abs/hep-ph/0103125" },
  { cite: "R. Dermíšek, A. Mafi, Phys. Rev. D 65, 055002 (2002), arXiv:hep-ph/0108139", href: "https://arxiv.org/abs/hep-ph/0108139" },
  { cite: "H. M. Lee, S. Raby, M. Ratz, G. G. Ross, R. Schieren, K. Schmidt-Hoberg, P. K. S. Vaudrevange, Phys. Lett. B 694, 491 (2011), arXiv:1009.0905", href: "https://arxiv.org/abs/1009.0905" },
];

// The paper, archived at Zenodo on 19 December 2026 (CIRISHolon papers/one_walk, the git tag
// one-walk). Its title and identifiers are language-neutral and stay here, like PAPERS; the
// label and the line are in the holonPage dictionary. The DOI names all versions; the record
// is this version's.
const PAPER = {
  title: "One walk: the object, its constants, and what they are named",
  doi: "https://doi.org/10.5281/zenodo.25430562",
  record: "https://zenodo.org/records/25430729",
  orcid: "https://orcid.org/0009-0005-2860-3676",
} as const;

// Further watching, as on the source page; titles stay as the videos' own.
const VIDEOS = [
  { title: "Can leptogenesis explain why there’s something instead of nothing?", by: "Fermilab", href: "https://www.youtube.com/watch?v=PsqEcGMjEfo", gloss: "watch1Gloss" },
  { title: "Can protons decay?", by: "Fermilab", href: "https://www.youtube.com/watch?v=HCS7Fd47-aA", gloss: "watch2Gloss" },
  { title: "The Universe Has Been Expanding Since the Big Bang. Just Not How We Thought.", by: "PBS Space Time", href: "https://www.youtube.com/watch?v=eYViePMalJE", gloss: "watch3Gloss" },
] as const;

// The four bits tables, as on the source page; the bit codes are language-neutral.
const BITS = [
  ["00", "bitsR1Read", "bitsR1What"],
  ["10", "bitsR2Read", "bitsR2What"],
  ["01", "bitsR3Read", "bitsR3What"],
  ["11", "bitsR4Read", "bitsR4What"],
] as const;
const BITS2 = [
  ["00 00", "bits2R1"],
  ["10 10, 11 11", "bits2R2"],
  ["10 01", "bits2R3"],
  ["10 11", "bits2R4"],
  ["10 00", "bits2R5"],
] as const;

const KINDS = [
  ["kinds1Title", "kinds1Body"],
  ["kinds2Title", "kinds2Body"],
  ["kinds3Title", "kinds3Body"],
  ["kinds4Title", "kinds4Body"],
] as const;

// The straight line keeps the source's emphasis: **bold** and *italic* marks in the
// dictionary strings, so translations can move them with the words they mark.
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

// The straight line (CIRISHolon CLAUDE.md, merged PR #198): twelve steps, each from
// something anyone can observe to the simplest explanation and the number a run returned.
const LINE = [
  { n: 1, title: "line1Title", body: "line1Body" },
  { n: 2, title: "line2Title", body: "line2Body", number: "line2Number" },
  { n: 3, title: "line3Title", body: "line3Body" },
  { n: 4, title: "line4Title", body: "line4Body" },
  { n: 5, title: "line5Title", body: "line5Body" },
  { n: 6, title: "line6Title", body: "line6Body" },
  { n: 7, title: "line7Title", body: "line7Body" },
  { n: 8, title: "line8Title", body: "line8Body" },
  { n: 9, title: "line9Title", body: "line9Body" },
  { n: 10, title: "line10Title", body: "line10Body", campaign: "line10Campaign" },
  { n: 11, title: "line11Title", body: "line11Body", campaigns: "line11Campaigns" },
  { n: 12, title: "line12Title", body: "line12Body", campaign: "line12Campaign" },
] as const;

// One frame (travel, then read) and one beat (three frames, the directions turned one
// place each). Drawn to the page's description; it adds no claim.
function FrameBeatDiagram({ p }: { p: Dictionary["holonPage"] }) {
  const accent = "rgb(124, 92, 230)";
  const turns = [
    ["x", "y", "z"],
    ["y", "z", "x"],
    ["z", "x", "y"],
  ];
  return (
    <figure style={{ margin: "8px 0 24px" }}>
      <svg
        viewBox="0 0 640 170"
        role="img"
        aria-label={p.diagramCaption}
        style={{ width: "100%", height: "auto", display: "block", color: "currentColor" }}
      >
        <defs>
          <marker id="holon-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={accent} />
          </marker>
        </defs>
        {/* One frame */}
        <text x="20" y="28" fontSize="15" fontWeight="700" fill="currentColor">{p.diagramFrame}</text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={20 + i * 70} y={70} width={60} height={60} rx={6} fill="none" stroke="currentColor" strokeOpacity={0.35} />
        ))}
        <circle cx={50} cy={100} r={9} fill={accent} />
        <line x1={62} y1={100} x2={100} y2={100} stroke={accent} strokeWidth={3} markerEnd="url(#holon-arrow)" />
        <circle cx={120} cy={100} r={14} fill="none" stroke={accent} strokeWidth={3} />
        <circle cx={120} cy={100} r={5} fill={accent} />
        <text x="86" y="62" fontSize="13" textAnchor="middle" fill="currentColor">1. {p.diagramTravel}</text>
        <text x="120" y="152" fontSize="13" textAnchor="middle" fill="currentColor">2. {p.diagramRead}</text>
        {/* One beat */}
        <text x="270" y="28" fontSize="15" fontWeight="700" fill="currentColor">{p.diagramBeat}</text>
        {turns.map((order, i) => (
          <g key={i} transform={`translate(${270 + i * 122}, 50)`}>
            <rect width={108} height={104} rx={8} fill="none" stroke="currentColor" strokeOpacity={0.35} />
            <text x={54} y={22} fontSize="12" textAnchor="middle" fill="currentColor" fillOpacity={0.7}>
              {i + 1}
            </text>
            {order.map((axis, j) => (
              <g key={axis}>
                <rect x={14 + j * 28} y={38} width={24} height={44} rx={4} fill={j === 0 ? accent : "none"} fillOpacity={j === 0 ? 0.85 : 0} stroke={accent} strokeWidth={1.5} />
                <text x={26 + j * 28} y={66} fontSize="14" fontWeight="700" textAnchor="middle" fill={j === 0 ? "#fff" : "currentColor"}>
                  {axis}
                </text>
              </g>
            ))}
            {i < 2 && <line x1={110} y1={52} x2={120} y2={52} stroke="currentColor" strokeOpacity={0.5} strokeWidth={2} markerEnd="url(#holon-arrow)" />}
          </g>
        ))}
      </svg>
      <figcaption className={s.footnote}>{p.diagramCaption}</figcaption>
    </figure>
  );
}

export default function HolonV2({ t, locale }: { t: Dictionary; locale: string }) {
  const p = t.holonPage;

  return (
    <PageShell
      nav={t.homeHero}
      locale={locale}
      accent="violet"
      kicker={p.kicker}
      title={p.title}
      belowTitle={
        <p className={s.lede}>
          {p.disclosureLine}{" "}
          <a href={BREAK} {...ext}>
            <b>{p.physicistLine}</b>
          </a>
        </p>
      }
      backHref="/"
      backLabel={t.pathsCommon.back}
      mtBanner={t.common.mtBanner}
    >
      {/* Top of the page (Eric, 4 December, mirroring CIRISHolon #209): the live model
          first, runnable in place, with a plain link as the fallback; then the lede. */}
      <section className={s.section} id="model">
        <HolonPlayer src={LADDER} still="/holon/braid.png" alt={p.pictureAlt} label={p.playLabel} />
        <div className={s.ctaRow} style={{ marginTop: 16 }}>
          <a href={LADDER} className={`${s.btn} ${s.btnP}`} {...ext}>
            ▶ {p.playOpen}
          </a>
          <a href={ANNOUNCEMENT} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.readLabel}
          </a>
        </div>
        <p className={s.footnote}>
          {p.playSub} <a href={LADDER} {...ext}>cirisai.github.io/CIRISHolon/ladder</a>
        </p>
        <p className={s.lede}>{p.lede}</p>
      </section>

      {/* The page starts with the walk (Eric, 4 December): what the grid is, what a beat is,
          and that the geometry forces the speed of light. The diagram sits with it. */}
      <section className={s.section} id="walk">
        <div className={s.callout}>
          <p className={s.paragraph}>
            <b>{p.walkLabel}</b>
          </p>
          <p className={s.paragraph}>{rich(p.walkP1)}</p>
          <p className={s.paragraph}>{rich(p.walkP2)}</p>
          <FrameBeatDiagram p={p} />
          <p className={s.paragraph}>{rich(p.walkP3)}</p>
        </div>
      </section>

      {/* The paper the walk is written up in: its title to the DOI, the Zenodo record and the
          ORCID iD. After the walk, so the page still starts with it. */}
      <section className={s.section} id="paper">
        <p className={s.sectionLabel}>{p.paperLabel}</p>
        <p className={s.paragraph}>
          <a href={PAPER.doi} {...ext}>
            <b>{PAPER.title}</b>
          </a>
        </p>
        <p className={s.paragraph}>{p.paperBody}</p>
        <p className={s.footnote}>
          DOI{" "}
          <a href={PAPER.doi} {...ext}>
            {PAPER.doi}
          </a>
          {" · "}Zenodo{" "}
          <a href={PAPER.record} {...ext}>
            {PAPER.record}
          </a>
          {" · "}ORCID iD{" "}
          <a href={PAPER.orcid} {...ext}>
            {PAPER.orcid}
          </a>
        </p>
      </section>

      {/* The straight line, after the walk: the chain from observables first, detail after. */}
      <section className={s.section} id="line">
        <p className={s.sectionLabel}>{p.lineLabel}</p>
        <p className={s.paragraph}>{rich(p.lineIntro)}</p>
        {LINE.map((step) => (
          <div key={step.n}>
            <p className={s.paragraph}>
              <b>
                {step.n}. {p[step.title]}
              </b>
            </p>
            <p className={s.paragraph}>{rich(p[step.body])}</p>
            {"number" in step && (
              <p className={s.paragraph}>
                <em>{p.lineNumber}</em> {rich(p[step.number])}
              </p>
            )}
            {"campaign" in step && (
              <p className={s.paragraph}>
                <em>{p.lineCampaign}</em> {rich(p[step.campaign])}
              </p>
            )}
            {"campaigns" in step && (
              <p className={s.paragraph}>
                <em>{p.lineCampaigns}</em> {rich(p[step.campaigns])}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* Stated first, as on the source page: why it is published, and that it is unproven. */}
      <section className={s.section} id="why">
        <div className={s.callout}>
          <p className={s.paragraph}>
            <b>{p.whyTitle}</b>
          </p>
          <p className={s.paragraph}>{p.whyP1}</p>
          <p className={s.paragraph}>
            {p.whyP2} <a href="#open">{p.unprovenBelow}</a>
            {" · "}
            <a href={`${LADDER}scientists.html#open`} {...ext}>
              {p.unprovenSci}
            </a>
            . {p.whyP2End}
          </p>
          <p className={s.paragraph}>{p.whyP3}</p>
          <p className={s.paragraph}>{p.whyP4}</p>
        </div>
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
        <p className={s.paragraph}>{p.cautionBody}</p>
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

      {/* What two days of runs changed (4 December 2026), from STEELMAN.md's table of the thirteen. */}
      <section className={s.section} id="update">
        <p className={s.sectionLabel}>{p.updateLabel}</p>
        <p className={s.paragraph}>{p.updateP2}</p>
        <p className={s.paragraph}>{p.updateP3}</p>
        <p className={s.paragraph}>{p.updateP4}</p>
      </section>

      {/* Four kinds of result, so each number is read for what it is. */}
      <section className={s.section} id="kinds">
        <p className={s.sectionLabel}>{p.kindsLabel}</p>
        <p className={s.paragraph}>{p.kindsIntro}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          {KINDS.map(([title, body]) => (
            <div key={title} className={`${s.card} ${s.cViolet}`}>
              <h3>{p[title]}</h3>
              <p>{p[body]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The page sorted into kinds (Eric, 4 December): forced by the geometry, results of the
          unified theory and the wall, open questions, runs in progress, checks. Bodies unchanged. */}
      <section className={s.section} id="forced">
        <p className={s.sectionLabel}>{p.forcedLabel}</p>
        <p className={s.paragraph}>{p.forcedIntro}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open1Title}</h3>
            <p>{p.open1Body}</p>
            <p>
              <a href={`${BLOB}/conformance/unify/LORENTZ3C_ROUTE_R.md`} {...ext}>
                LORENTZ3C_ROUTE_R.md
              </a>
            </p>
          </div>
        </div>
        <p className={s.paragraph}>
          <a href="#line">{p.lineLabel}</a> 1–9
        </p>
      </section>

      {/* The bits (source page #bits): when a thing is read, and what each pattern left over. */}
      <section className={s.section} id="bits">
        <p className={s.sectionLabel}>{p.bitsLabel}</p>
        <p className={s.paragraph}>{p.bitsP1}</p>
        <div className={table.tableWrap}>
          <table className={table.table}>
            <thead>
              <tr>
                <th className={table.colText}>{p.bitsTh1}</th>
                <th className={table.colText}>{p.bitsTh2}</th>
                <th className={table.colText}>{p.bitsTh3}</th>
              </tr>
            </thead>
            <tbody>
              {BITS.map(([code, read, what]) => (
                <tr key={code}>
                  <td className={table.colText}><code>{code}</code></td>
                  <td className={table.colText}>{p[read]}</td>
                  <td className={table.colText}>{p[what]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.paragraph}>{p.bitsP2}</p>
        <div className={table.tableWrap}>
          <table className={table.table}>
            <thead>
              <tr>
                <th className={table.colText}>{p.bits2Th1}</th>
                <th className={table.colText}>{p.bits2Th2}</th>
              </tr>
            </thead>
            <tbody>
              {BITS2.map(([code, what]) => (
                <tr key={code}>
                  <td className={table.colText}><code>{code}</code></td>
                  <td className={table.colText}>{p[what]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.paragraph}>{p.bitsP3}</p>
        <p className={s.paragraph}>{p.bitsP4}</p>
        <p className={s.paragraph}>{p.bitsP5}</p>
      </section>

      <section className={s.section} id="results">
        <p className={s.sectionLabel}>{p.resultsLabel}</p>
        <p className={s.paragraph}>{p.resultsIntro}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open7Title}</h3>
            <p>{p.open7Body}</p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open3Title}</h3>
            <p>{p.open3Body}</p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open13Title}</h3>
            <p>{p.open13Body}</p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open5Title}</h3>
            <p>{p.open5Body}</p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open6Title}</h3>
            <p>{p.open6Body}</p>
          </div>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.open2Title}</h3>
            <p>{p.open2Body}</p>
          </div>
        </div>
      </section>

      <section className={s.section} id="open">
        <p className={s.sectionLabel}>{p.openLabel}</p>
        <p className={s.paragraph}>{p.openIntro}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{p.open11Title}</h3>
            <p>{p.open11Body}</p>
          </div>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{p.open4Title}</h3>
            <p>{p.open4Body}</p>
          </div>
        </div>
      </section>

      <section className={s.section} id="runs">
        <p className={s.sectionLabel}>{p.runsLabel}</p>
        <p className={s.paragraph}>{p.runsIntro}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open8Title}</h3>
            <p>{p.open8Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open9Title}</h3>
            <p>{p.open9Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open14Title}</h3>
            <p>{p.open14Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open15Title}</h3>
            <p>{p.open15Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open16Title}</h3>
            <p>{p.open16Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open17Title}</h3>
            <p>{p.open17Body}</p>
          </div>
        </div>
      </section>

      <section className={s.section} id="checks">
        <p className={s.sectionLabel}>{p.checksLabel}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open10Title}</h3>
            <p>{p.open10Body}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{p.open12Title}</h3>
            <p>{p.open12Body}</p>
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
          <a href={`${LADDER}spiritual.html`} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.deeperSpirit}
          </a>
          <a href={`${LADDER}scientists.html`} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.deeperSci}
          </a>
        </div>
      </section>

      <section className={s.section}>
        <p className={s.sectionLabel}>{p.shouldersLabel}</p>
        <p className={s.paragraph}>
          {p.shouldersP1}{" "}
          <a href={`${BLOB}/STANCE.md`} {...ext}>
            STANCE.md
          </a>
        </p>
        <p className={s.paragraph}>{p.shouldersP2}</p>
        <ol className={s.footnote} style={{ paddingLeft: 20 }}>
          {PAPERS.map((x) => (
            <li key={x.href}>
              <a href={x.href} {...ext}>
                {x.cite}
              </a>
            </li>
          ))}
        </ol>
        <p className={s.paragraph}>
          <b>{p.watchLabel}</b> {p.watchLead}
        </p>
        <ul className={s.footnote} style={{ paddingLeft: 20 }}>
          {VIDEOS.map((v) => (
            <li key={v.href}>
              <a href={v.href} {...ext}>
                {v.title}
              </a>{" "}
              ({v.by}): {p[v.gloss]}
            </li>
          ))}
        </ul>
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
        <p className={s.footnote}>{p.creditLine}</p>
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
