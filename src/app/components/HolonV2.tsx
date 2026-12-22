// /holon: the paper "One walk" in plain words, from the holonPage dictionary.
// The claims follow the paper at CIRISHolon's git tag one-walk, with
// conformance/ERRATA_2026-12-20.md (the measured neutrino ratio is NuFIT 6.1's
// 33.32 +- 0.90; JUNO has not published one). "What the math shows" is a result
// checked in Lean; "How I read it" is one of the paper's Identifications, open.

import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import HolonPlayer from "@/app/components/HolonPlayer";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";
import h from "@/app/components/holon.module.css";

const IO = "https://cirisai.github.io/CIRISHolon";
const ANNOUNCEMENT = `${IO}/frame/`;
const LADDER = `${IO}/ladder/`;
const REPO = "https://github.com/CIRISAI/CIRISHolon";
const ASKULLY = "https://askully.org/posts/ASK-2612.00021/";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

type Copy = Dictionary["holonPage"];

// Archived at Zenodo on 19 December 2026. The DOI names all versions; the record is
// this version's. Title and identifiers are language-neutral and stay here.
const PAPER = {
  title: "One walk: the object, its constants, and what they are named",
  doi: "https://doi.org/10.5281/zenodo.25430562",
  record: "https://zenodo.org/records/25430729",
  orcid: "https://orcid.org/0009-0005-2860-3676",
} as const;

// The papers the shoulders paragraphs name. Each checked against INSPIRE and Crossref.
const PAPERS: { cite: string; href: string }[] = [
  { cite: "C. Cedzich, A. Joye, A. H. Werner, R. F. Werner, arXiv:2408.02108", href: "https://arxiv.org/abs/2408.02108" },
  { cite: "H. Georgi, S. L. Glashow, Phys. Rev. Lett. 32, 438 (1974)", href: "https://doi.org/10.1103/PhysRevLett.32.438" },
  { cite: "J. C. Pati, A. Salam, Phys. Rev. D 10, 275 (1974)", href: "https://doi.org/10.1103/PhysRevD.10.275" },
  { cite: "Y. Kawamura, Prog. Theor. Phys. 105, 999 (2001), arXiv:hep-ph/0012125", href: "https://arxiv.org/abs/hep-ph/0012125" },
  { cite: "L. J. Hall, Y. Nomura, Phys. Rev. D 64, 055003 (2001), arXiv:hep-ph/0103125", href: "https://arxiv.org/abs/hep-ph/0103125" },
  { cite: "R. Dermíšek, A. Mafi, Phys. Rev. D 65, 055002 (2002), arXiv:hep-ph/0108139", href: "https://arxiv.org/abs/hep-ph/0108139" },
  { cite: "H. M. Lee, S. Raby, M. Ratz, G. G. Ross, R. Schieren, K. Schmidt-Hoberg, P. K. S. Vaudrevange, Phys. Lett. B 694, 491 (2011), arXiv:1009.0905", href: "https://arxiv.org/abs/1009.0905" },
];

// Titles stay as the videos' own.
const VIDEOS = [
  { title: "Can protons decay?", by: "Fermilab", href: "https://www.youtube.com/watch?v=HCS7Fd47-aA", gloss: "watch2Gloss" },
  { title: "The Universe Has Been Expanding Since the Big Bang. Just Not How We Thought.", by: "PBS Space Time", href: "https://www.youtube.com/watch?v=eYViePMalJE", gloss: "watch3Gloss" },
] as const;

// The paper's Predictions 5.17, 5.22 and 5.20: the walk's value, the measured one, its error.
const MATCHES = [
  { title: "match1Title", body: "match1Body", walk: 5.333, mean: 5.364, err: 0.065, walkText: "5.33", measuredText: "5.36 ± 0.07" },
  { title: "match2Title", body: "match2Body", walk: 0.9688, mean: 0.9649, err: 0.0042, walkText: "0.969", measuredText: "0.965 ± 0.004" },
  { title: "match3Title", body: "match3Body", walk: 0.11793, mean: 0.118, err: 0.0009, walkText: "0.1179", measuredText: "0.1180 ± 0.0009" },
] as const;

// Prediction 5.1, against NuFIT 6.1's ratio.
const RATIO = { walk: 33.361, mean: 33.32, err: 0.9, from: 32, to: 35 } as const;

// **bold** and *italic* marks sit in the dictionary strings, so translations can move
// them with the words they mark.
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function Cells({ children }: { children: ReactNode }) {
  return <div className={h.cells}>{children}</div>;
}

/** The proved statement, and beside it the physical reading where there is one. */
function MathAndReading({ p, math, reading }: { p: Copy; math: string; reading?: string }) {
  return (
    <div className={h.pair}>
      <div>
        <p className={h.pairLabel}>{p.mathLabel}</p>
        <p>{math}</p>
      </div>
      {reading && (
        <div>
          <p className={h.pairLabel}>{p.readingLabel}</p>
          <p>{reading}</p>
        </div>
      )}
    </div>
  );
}

function SpeedFigure({ p }: { p: Copy }) {
  const labels = [p.figStart, p.after1, p.after2, p.after3];
  return (
    <figure className={h.fig}>
      <div aria-hidden="true">
        {labels.map((label, frame) => (
          <div key={label} className={h.row}>
            <span>{label}</span>
            <Cells>
              {[-3, -2, -1, 0, 1, 2, 3].map((x) => (
                <span key={x} className={`${h.cell} ${Math.abs(x) <= frame ? h.on : ""}`} />
              ))}
            </Cells>
          </div>
        ))}
      </div>
      <figcaption className={h.caption}>{p.speedFig}</figcaption>
    </figure>
  );
}

// Definition 1.5: directions a, b, c, b, a with c twice as long, turned one place a frame.
const BEAT = [
  [1, 2, 3, 2, 1],
  [2, 3, 1, 3, 2],
  [3, 1, 2, 1, 3],
];

function BeatFigure({ p }: { p: Copy }) {
  const labels = [p.figFrame1, p.figFrame2, p.figFrame3];
  const tone = ["", h.on, h.axis2, ""];
  return (
    <figure className={h.fig}>
      {BEAT.map((steps, i) => (
        <div key={i} className={h.row}>
          <span>{labels[i]}</span>
          <Cells>
            {steps.map((axis, j) => (
              <span key={j} className={`${h.cell} ${tone[axis]} ${j === 2 ? h.double : ""}`}>
                {axis}
              </span>
            ))}
          </Cells>
        </div>
      ))}
      <figcaption className={h.caption}>{p.beatFig}</figcaption>
    </figure>
  );
}

function ThirdsFigure({ p }: { p: Copy }) {
  const rows = [
    [p.after1, "1/3"],
    [p.after2, "2/3"],
    [p.after3, p.whole],
  ];
  return (
    <figure className={h.fig}>
      {rows.map(([label, share], i) => (
        <div key={label} className={h.row}>
          <span>{label}</span>
          <Cells>
            {[0, 1, 2].map((x) => (
              <span key={x} className={`${h.cell} ${x <= i ? h.on : ""}`} />
            ))}
            <span className={h.share}>{share}</span>
          </Cells>
        </div>
      ))}
    </figure>
  );
}

function OrderFigure({ p }: { p: Copy }) {
  const rows = [
    [p.antiMatter, p.diagramTravel, p.diagramRead],
    [p.antiAnti, p.diagramRead, p.diagramTravel],
  ];
  return (
    <figure className={h.fig}>
      {rows.map(([label, first, second], i) => (
        <div key={label} className={h.row}>
          <span>{label}</span>
          <Cells>
            <span className={`${h.cell} ${i === 0 ? h.on : ""}`}>{first}</span>
            <span className={h.arrow} aria-hidden="true">→</span>
            <span className={`${h.cell} ${i === 1 ? h.on : ""}`}>{second}</span>
          </Cells>
        </div>
      ))}
    </figure>
  );
}

function LabelsFigure({ p }: { p: Copy }) {
  return (
    <figure className={h.fig}>
      <div className={h.labels} aria-hidden="true">
        {Array.from({ length: 32 }, (_, word) => {
          const bits = [16, 8, 4, 2, 1].map((b) => (word & b) !== 0);
          const kept = bits.filter((on) => !on).length % 2 === 0;
          return (
            <span key={word} className={`${h.label} ${kept ? h.kept : ""}`}>
              {bits.map((on, i) => (
                <span key={i} className={`${h.dot} ${on ? h.lit : ""}`} />
              ))}
            </span>
          );
        })}
      </div>
      <figcaption className={h.caption}>{p.wordsFig}</figcaption>
    </figure>
  );
}

/** A measured range (mean ± err) with the walk's value marked on it. */
function Scale({ from, to, mean, err, walk }: { from: number; to: number; mean: number; err: number; walk: number }) {
  const at = (x: number) => ((x - from) / (to - from)) * 100;
  return (
    <div className={h.scale} aria-hidden="true">
      <span className={h.band} style={{ left: `${at(mean - err)}%`, width: `${at(mean + err) - at(mean - err)}%` }} />
      <span className={h.mark} style={{ left: `${at(walk)}%` }} />
    </div>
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
        <>
          <p className={s.lede}>{p.lede}</p>
          <p className={h.caption}>{p.disclosureLine}</p>
          <div className={s.ctaRow} style={{ marginTop: 22 }}>
            <a href={ASKULLY} className={`${s.btn} ${s.btnP}`} {...ext}>
              {p.askullyLabel}
            </a>
            <a href={PAPER.doi} className={`${s.btn} ${s.btnS}`} {...ext}>
              {p.paperCta}
            </a>
          </div>
        </>
      }
      backHref="/"
      backLabel={t.pathsCommon.back}
      mtBanner={t.common.mtBanner}
    >
      {/* The live model stays at the top, runnable in place (Eric, 4 December 2026). */}
      <section className={s.section} id="model">
        <HolonPlayer src={LADDER} still="/holon/braid.png" alt={p.pictureAlt} label={p.playLabel} />
        <p className={h.caption}>
          {p.playSub}{" "}
          <a href={LADDER} {...ext}>
            {p.playOpen}
          </a>
        </p>
      </section>

      <section className={s.section} id="walk">
        <h2 className={s.h2}>{p.gridTitle}</h2>
        <p className={s.paragraph}>{p.gridP1}</p>
        <p className={s.paragraph}>{rich(p.gridP2)}</p>
        <p className={s.paragraph}>{p.gridP3}</p>
      </section>

      <section className={s.section} id="speed">
        <h2 className={s.h2}>{p.speedTitle}</h2>
        <p className={s.paragraph}>{p.speedP1}</p>
        <SpeedFigure p={p} />
        <MathAndReading p={p} math={p.speedMath} reading={p.speedReading} />
      </section>

      <section className={s.section} id="beat">
        <h2 className={s.h2}>{p.beatTitle}</h2>
        <p className={s.paragraph}>{p.beatP1}</p>
        <p className={s.paragraph}>{rich(p.beatP2)}</p>
        <BeatFigure p={p} />
        <MathAndReading p={p} math={p.beatMath} />
      </section>

      <section className={s.section} id="thirds">
        <h2 className={s.h2}>{p.thirdsTitle}</h2>
        <p className={s.paragraph}>{p.thirdsP1}</p>
        <p className={s.paragraph}>{p.thirdsP2}</p>
        <ThirdsFigure p={p} />
        <MathAndReading p={p} math={p.thirdsMath} reading={p.thirdsReading} />
      </section>

      <section className={s.section} id="notes">
        <h2 className={s.h2}>{p.notesTitle}</h2>
        <p className={s.paragraph}>{p.notesP1}</p>
        <p className={s.paragraph}>{p.notesP2}</p>
        <MathAndReading p={p} math={p.notesMath} />
      </section>

      <section className={s.section} id="antimatter">
        <h2 className={s.h2}>{p.antiTitle}</h2>
        <p className={s.paragraph}>{p.antiP1}</p>
        <p className={s.paragraph}>{p.antiP2}</p>
        <OrderFigure p={p} />
        <MathAndReading p={p} math={p.antiMath} reading={p.antiReading} />
      </section>

      <section className={s.section} id="sixteen">
        <h2 className={s.h2}>{p.wordsTitle}</h2>
        <p className={s.paragraph}>{p.wordsP1}</p>
        <p className={s.paragraph}>{p.wordsP2}</p>
        <LabelsFigure p={p} />
        <MathAndReading p={p} math={p.wordsMath} reading={p.wordsReading} />
      </section>

      <section className={s.section} id="data">
        <h2 className={s.h2}>{p.matchTitle}</h2>
        <p className={s.paragraph} style={{ marginBottom: 20 }}>{p.matchP1}</p>
        {MATCHES.map((m) => (
          <div key={m.title} className={h.match}>
            <h3>{p[m.title]}</h3>
            <p>{p[m.body]}</p>
            <div className={h.values}>
              <span>
                {p.matchWalk} <b>{m.walkText}</b>
              </span>
              <span>
                {p.matchMeasured} {m.measuredText}
              </span>
            </div>
            <Scale from={m.mean - 2 * m.err} to={m.mean + 2 * m.err} mean={m.mean} err={m.err} walk={m.walk} />
          </div>
        ))}
        <p className={s.paragraph}>{p.matchP2}</p>
      </section>

      <section className={s.callout} id="number">
        <h2 className={s.h2}>{p.numberTitle}</h2>
        <p className={s.paragraph}>{p.numberP1}</p>
        <p className={h.big}>33.36</p>
        <Scale {...RATIO} />
        <div className={h.ends} aria-hidden="true">
          <span>{RATIO.from}</span>
          <span>{RATIO.to}</span>
        </div>
        <p className={h.caption}>{p.numberToday}</p>
        <p className={s.paragraph} style={{ marginTop: 18 }}>{p.numberP2}</p>
        <p className={s.paragraph}>{p.numberP3}</p>
      </section>

      <section className={s.section} id="break">
        <h2 className={s.h2}>{p.noTitle}</h2>
        <p className={s.paragraph}>{p.noP1}</p>
        <ol className={h.list}>
          {[p.no1, p.no2, p.no3, p.no4, p.no5].map((text, i) => (
            <li key={i}>{text}</li>
          ))}
        </ol>
      </section>

      {/* 65 is the count of results the paper marks proved. Its Appendix F has 69 rows: these,
          the three Rulings (they rest on an adopted principle) and Computation C.2. */}
      <section className={s.section} id="open">
        <h2 className={s.h2}>{p.provedTitle}</h2>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cViolet}`}>
            <h3>{p.provedCard}</h3>
            <p className={h.count}>65</p>
            <p>{p.provedBody}</p>
          </div>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{p.openCard}</h3>
            <p className={h.count}>{p.openCount}</p>
            <p>{p.openBody}</p>
          </div>
        </div>
      </section>

      <section className={s.section} id="origin">
        <h2 className={s.h2}>{p.originTitle}</h2>
        <p className={s.paragraph}>{p.originP1}</p>
        <blockquote className={h.quote}>{p.originQuote}</blockquote>
        <p className={h.caption}>{p.originNote}</p>
      </section>

      <section className={s.section} id="check">
        <h2 className={s.h2}>{p.checkTitle}</h2>
        <p className={s.paragraph}>{p.checkP1}</p>
        <p className={s.paragraph}>{rich(p.check1)}</p>
        <p className={s.paragraph}>{rich(p.check2)}</p>
        <p className={s.paragraph}>{rich(p.check3)}</p>
        <div className={s.ctaRow} style={{ marginTop: 20 }}>
          <a href={ASKULLY} className={`${s.btn} ${s.btnP}`} {...ext}>
            {p.askullyLabel}
          </a>
          <a href={`${LADDER}scientists.html`} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.sciLabel}
          </a>
          <a href={REPO} className={`${s.btn} ${s.btnS}`} {...ext}>
            {p.repoLabel}
          </a>
        </div>
      </section>

      <section className={s.section} id="paper">
        <h2 className={s.h2}>{p.paperLabel}</h2>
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

      <section className={s.section} id="credit">
        <h2 className={s.h2}>{p.shouldersLabel}</h2>
        <p className={s.paragraph}>{p.shouldersP1}</p>
        <p className={s.paragraph}>{p.shouldersP2}</p>
        <ol className={s.footnote} style={{ paddingInlineStart: 20 }}>
          {PAPERS.map((x) => (
            <li key={x.href}>
              <a href={x.href} {...ext}>
                {x.cite}
              </a>
            </li>
          ))}
        </ol>
        <p className={s.paragraph} style={{ marginTop: 20 }}>
          <b>{p.watchLabel}</b> {p.watchLead}
        </p>
        <ul className={s.footnote} style={{ paddingInlineStart: 20 }}>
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

      <section className={s.cta}>
        <p className={h.caption}>{p.creditLine}</p>
        <p className={h.caption}>
          {p.earlierNote}{" "}
          <a href={ANNOUNCEMENT} {...ext}>
            {p.earlierLink}
          </a>
        </p>
      </section>
    </PageShell>
  );
}
