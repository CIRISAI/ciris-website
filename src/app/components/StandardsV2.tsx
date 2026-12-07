// Cited tracking page (/standards), localized. CIRIS's IETF Internet-Drafts:
// each draft's versions and dates, what changed in the latest, who cites it, and
// the SCITT list thread it sits in. Versions, dates, draft titles and every URL
// are data in this file, read from the IETF datatracker and mail archive
// (2026-12-07); update DRAFTS on each new posting. Prose is t.standardsPage.
// Wording limit: all drafts here are individual Internet-Drafts (work in
// progress); never say a working group or a standard adopted or cites CEG.

import type { Dictionary } from "@/i18n/dictionaries";
import { DEFAULT_LOCALE, localizeHref } from "@/i18n/config";
import Link from "next/link";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";

const A = { target: "_blank", rel: "noopener noreferrer" } as const;
const DT = "https://datatracker.ietf.org/doc";
const LIST = "https://mailarchive.ietf.org/arch/msg/scitt";

type P = Dictionary["standardsPage"];
type Key = keyof P;

type Draft = {
  name: string;
  title: string; // the draft's own title, kept in English as published
  about: Key;
  versions: [string, string][]; // [rev, posted date], oldest first
  changesLabel: Key;
  changes: Key[];
  citedBy: { name: string; title: string; note: Key }[];
  ours: string[]; // our own drafts that cite this one
  noneOutside?: Key;
};

const DRAFTS: Draft[] = [
  {
    name: "draft-moore-scitt-ciris-ceg",
    title: "Signed Attestation Rows of the CIRIS Epistemic Grammar and Their Relationship to SCITT",
    about: "cegAbout",
    versions: [
      ["00", "2026-10-23"],
      ["01", "2026-11-17"],
      ["02", "2026-11-20"],
      ["03", "2026-11-20"],
      ["04", "2026-11-25"],
      ["05", "2026-12-07"],
    ],
    changesLabel: "cegChangesLabel",
    changes: ["cegC1", "cegC2", "cegC3", "cegC4", "cegC5"],
    citedBy: [
      {
        name: "draft-mih-scitt-common-layer",
        title: "Typed Signed Statements and Cross-Statement References for SCITT",
        note: "mihNote",
      },
      {
        name: "draft-nestorov-scitt-p10-underdetermination",
        title: "P10 Underdetermination Profile: Adjudication Statements over SCITT",
        note: "infoNote",
      },
      {
        name: "draft-sparysh-pala-audit",
        title:
          "PALA-1: A Tamper-Evident Audit Record Format for Constrained and Disconnected Deployments",
        note: "infoNote",
      },
      {
        name: "draft-yetis-scitt-figure-receipts",
        title: "Figure Statements: A SCITT Profile for Published Figures Given to AI Agents",
        note: "infoNote",
      },
    ],
    ours: ["draft-moore-scitt-ciris-trace", "draft-moore-scitt-ciris-trace-context"],
  },
  {
    name: "draft-moore-scitt-ciris-trace",
    title: "Signed Reasoning Traces of CIRIS Agents",
    about: "traceAbout",
    versions: [
      ["00", "2026-11-20"],
      ["01", "2026-12-07"],
    ],
    changesLabel: "traceChangesLabel",
    changes: ["traceC1", "traceC2", "traceC3", "traceC4"],
    citedBy: [],
    ours: ["draft-moore-scitt-ciris-ceg", "draft-moore-scitt-ciris-trace-context"],
    noneOutside: "noneOutside",
  },
  {
    name: "draft-moore-scitt-ciris-trace-context",
    title: "Context Manifests: Prompt Context Provenance for AI Agent Decision Traces",
    about: "contextAbout",
    versions: [
      ["00", "2026-11-20"],
      ["01", "2026-12-07"],
    ],
    changesLabel: "contextChangesLabel",
    changes: ["contextC1", "contextC2", "contextC3"],
    citedBy: [],
    ours: ["draft-moore-scitt-ciris-ceg", "draft-moore-scitt-ciris-trace"],
    noneOutside: "noneOutside",
  },
];

// The SCITT list thread, oldest first. Each is a public archive message.
const THREAD: { date: string; body: Key; href: string }[] = [
  { date: "2026-11-27", body: "list1", href: `${LIST}/gr5rSugxbVOD5UDw9Xf4pRP3Hco/` },
  { date: "2026-11-27", body: "list2", href: `${LIST}/-M3Yq65Hfg40bwumJ1QxLpNslxA/` },
  { date: "2026-12-04", body: "list3", href: `${LIST}/_vhBhUkyStJFaeZojqSO9n7o4HI/` },
  { date: "2026-12-06", body: "list4", href: `${LIST}/rut3fSxUV_psbH4sto8S5ZOm_sc/` },
];

const MIH = `${DT}/html/draft-mih-scitt-common-layer-00`;
const IETF_SRC = "https://github.com/CIRISAI/CIRISConstitution/tree/main/ietf";
const RATCHET_M4 = "https://cirisai.github.io/RATCHET/explorer/?view=runs&a=m4-agent3";
const REFBY = `${DT}/draft-moore-scitt-ciris-ceg/referencedby/`;

const mono: React.CSSProperties = {
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
  fontSize: "0.92em",
  wordBreak: "break-word",
};

export default function StandardsV2({ t, locale }: { t: Dictionary; locale: string }) {
  const p = t.standardsPage;
  const lh = (href: string) => localizeHref(href, locale);

  return (
    <PageShell
      nav={t.homeHero}
      locale={locale}
      accent="teal"
      kicker={p.kicker}
      title={p.title}
      lede={p.lede}
      backHref="/"
      backLabel={t.pathsCommon.back}
      mtBanner={locale !== DEFAULT_LOCALE ? t.common.mtBanner : undefined}
    >
      {/* 1 · Who cites us */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s1label}</p>
        <h2 className={s.h2}>{p.s1h2}</h2>
        <p className={s.paragraph}>{p.s1p1}</p>
        <div className={s.callout}>
          <p className={s.paragraph}>
            <a href={MIH} {...A}>
              <b style={mono}>draft-mih-scitt-common-layer-00</b>
            </a>
          </p>
          <p className={s.paragraph}>{p.mihBody}</p>
        </div>
        <p className={s.footnote}>
          <a href={REFBY} {...A}>
            {p.refbyLink}
          </a>
        </p>
      </section>

      {/* 2 · The tracker: one card per draft */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s2label}</p>
        <h2 className={s.h2}>{p.s2h2}</h2>
        <p className={s.paragraph}>{p.s2p1}</p>
        {DRAFTS.map((d) => {
          const [rev, date] = d.versions[d.versions.length - 1];
          return (
            <div key={d.name} className={`${s.card} ${s.cTeal}`} style={{ marginBottom: 20 }}>
              <h3>{d.title}</h3>
              <p>
                <a href={`${DT}/${d.name}/`} {...A}>
                  <span style={mono}>
                    {d.name}-{rev}
                  </span>
                </a>
              </p>
              <p>{p[d.about]}</p>
              <p>
                <b>{p.currentLabel}</b> -{rev}, {date} · {p.statusValue}
              </p>
              <p>
                <b>{p.historyLabel}</b>{" "}
                {d.versions.map(([r, dt], i) => (
                  <span key={r}>
                    {i > 0 && " · "}
                    <a href={`${DT}/${d.name}/${r}/`} {...A}>
                      -{r}
                    </a>{" "}
                    {dt}
                  </span>
                ))}
              </p>
              <p>
                <b>{p[d.changesLabel]}</b>
              </p>
              <ul style={{ margin: "0 0 12px 1.2em", padding: 0 }}>
                {d.changes.map((c) => (
                  <li key={c} style={{ marginBottom: 6 }}>
                    {p[c]}
                  </li>
                ))}
              </ul>
              <p>
                <b>{p.citedByLabel}</b>
              </p>
              {d.citedBy.length > 0 ? (
                <ul style={{ margin: "0 0 12px 1.2em", padding: 0 }}>
                  {d.citedBy.map((c) => (
                    <li key={c.name} style={{ marginBottom: 6 }}>
                      <a href={`${DT}/${c.name}/`} {...A}>
                        <span style={mono}>{c.name}</span>
                      </a>
                      , &ldquo;{c.title}&rdquo;. {p[c.note]}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{d.noneOutside ? p[d.noneOutside] : null}</p>
              )}
              <p>
                <b>{p.oursLabel}</b>{" "}
                {d.ours.map((o, i) => (
                  <span key={o}>
                    {i > 0 && " · "}
                    <a href={`${DT}/${o}/`} {...A}>
                      <span style={mono}>{o}</span>
                    </a>
                  </span>
                ))}
              </p>
            </div>
          );
        })}
      </section>

      {/* 3 · On the SCITT list */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s3label}</p>
        <h2 className={s.h2}>{p.s3h2}</h2>
        <p className={s.paragraph}>{p.s3p1}</p>
        {THREAD.map((m) => (
          <p key={m.href} className={s.paragraph}>
            <b>{m.date}</b> · {p[m.body]}{" "}
            <a href={m.href} {...A}>
              {p.readMessage}
            </a>
          </p>
        ))}
      </section>

      {/* 4 · Running code, as measured */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s4label}</p>
        <h2 className={s.h2}>{p.s4h2}</h2>
        <p className={s.paragraph}>{p.s4p1}</p>
        <p className={s.paragraph}>
          {p.s4p2}{" "}
          <a href={RATCHET_M4} {...A}>
            {p.s4link}
          </a>
        </p>
      </section>

      {/* 5 · The one limits section */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s5label}</p>
        <h2 className={s.h2}>{p.s5h2}</h2>
        <p className={s.paragraph}>{p.s5p1}</p>
      </section>

      <section className={s.cta}>
        <p className={s.ctaPara}>{p.ctaPara}</p>
        <div className={s.ctaRow}>
          <a href={`${DT}/draft-moore-scitt-ciris-ceg/`} {...A} className={`${s.btn} ${s.btnP}`}>
            {p.btnDatatracker}
          </a>
          <a href={IETF_SRC} {...A} className={`${s.btn} ${s.btnS}`}>
            {p.btnSource}
          </a>
          <Link href={lh("/grammar")} className={`${s.btn} ${s.btnS}`}>
            {p.btnGrammar}
          </Link>
          <Link href={lh("/crypto-agility")} className={`${s.btn} ${s.btnS}`}>
            {p.btnCrypto}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
