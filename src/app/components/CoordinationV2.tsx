// Cited explainer (/coordination), localized. How CIRIS 3.0 coordinates with
// no coordinator, as three parts: record (CEG), meaning (CIRISKernel), privacy
// (CIRISLock). Prose is t.coordinationPage.
// Wording limits, from the repositories' own text (read 2026-12-09):
//  - never "no coordination": keeping and concluding need none; counting needs
//    n - t + 1 receipts. The claim is "no coordinator".
//  - the kernel is live (server 0.6 line); the lock is a reference and guards
//    nothing yet. Flip the lock's chip only when it is in a shipped build.
//  - nothing in the lock is new cryptography; DSKE (draft-mwag-dske) covers the
//    hub design with a proof. Never "unique", never "zero assumptions".

import type { Dictionary } from "@/i18n/dictionaries";
import { DEFAULT_LOCALE, localizeHref } from "@/i18n/config";
import Link from "next/link";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";
import { StatusChip, type ChipKind } from "@/app/components/redesign/StatusChip";

const A = { target: "_blank", rel: "noopener noreferrer" } as const;
const KERNEL = "https://github.com/CIRISAI/CIRISKernel";
const KERNEL_PAGE = "https://cirisai.github.io/CIRISKernel/";
const LOCK = "https://github.com/CIRISAI/CIRISLock";
const CALM = "https://arxiv.org/abs/1901.01930";
const DSKE = "https://datatracker.ietf.org/doc/draft-mwag-dske/";

type P = Dictionary["coordinationPage"];
type Key = keyof P;

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: 16,
  margin: "16px 0",
};

const PARTS: {
  tone: string;
  chip: ChipKind;
  title: Key;
  name: Key;
  body: Key;
  relies: Key;
  note?: Key;
  link: Key;
  href: string;
  internal?: boolean;
}[] = [
  { tone: s.cTeal, chip: "shipping", title: "recTitle", name: "recName", body: "recBody", relies: "recRelies", link: "recLink", href: "/standards", internal: true },
  { tone: s.cCyan, chip: "shipping", title: "meanTitle", name: "meanName", body: "meanBody", relies: "meanRelies", link: "meanLink", href: KERNEL_PAGE },
  { tone: s.cBrass, chip: "inDev", title: "privTitle", name: "privName", body: "privBody", relies: "privRelies", note: "privNote", link: "privLink", href: LOCK },
];

const KINDS: [Key, Key][] = [
  ["k1Title", "k1Body"],
  ["k2Title", "k2Body"],
  ["k3Title", "k3Body"],
];
const BUYS: [Key, Key][] = [
  ["c1Title", "c1Body"],
  ["c2Title", "c2Body"],
  ["c3Title", "c3Body"],
  ["c4Title", "c4Body"],
];
const OWED: Key[] = ["o1", "o2", "o3", "o4", "o5", "o6"];
const OSSICLE = "https://github.com/CIRISAI/CIRISOssicle";
const EDGE = "https://github.com/CIRISAI/CIRISEdge";
// Relay steering: leviculum v0.33.0+ciris.1 (relay_routes, connect_via, via_relay).
const LEVICULUM = "https://github.com/CIRISAI/leviculum";
// The two conditions the lock cannot meet with code alone. Each names the CIRIS
// work that starts on it and what that work has not shown. Ossicle's rates are
// its own notes (CIRISArray README 120 kbps; strain_gauge.py 465 kbps raw).
const HARD: { title: Key; why: Key; have: Key; open: Key; link: Key; href: string; link2?: Key; href2?: string }[] = [
  { title: "hp1Title", why: "hp1Why", have: "hp1Have", open: "hp1Open", link: "hp1Link", href: OSSICLE },
  { title: "hp2Title", why: "hp2Why", have: "hp2Have", open: "hp2Open", link: "hp2Link", href: LEVICULUM, link2: "hp2Link2", href2: EDGE },
];
const COMPARE: [Key, Key, string?][] = [
  ["cmp1Title", "cmp1Body"],
  ["cmp2Title", "cmp2Body"],
  ["cmp3Title", "cmp3Body", DSKE],
  ["cmp4Title", "cmp4Body"],
];

export default function CoordinationV2({ t, locale }: { t: Dictionary; locale: string }) {
  const p = t.coordinationPage;
  const chips = t.rd.chips;
  const lh = (href: string) => localizeHref(href, locale);

  return (
    <PageShell
      nav={t.homeHero}
      locale={locale}
      accent="cyan"
      kicker={p.kicker}
      title={p.title}
      lede={p.lede}
      backHref="/"
      backLabel={t.pathsCommon.back}
      mtBanner={locale !== DEFAULT_LOCALE ? t.common.mtBanner : undefined}
    >
      {/* 0 · The claim, first. A stated belief, never a proof. */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.claimLabel}</p>
        <div className={s.callout}>
          <h2 className={s.h2}>{p.claimH2}</h2>
          <p className={s.paragraph}>{p.claimP1}</p>
          <p className={s.paragraph}>{p.claimP2}</p>
          <p className={s.paragraph}>
            <Link href={lh("/constitutional-mesh")}>{p.claimMesh}</Link>
          </p>
        </div>
      </section>

      {/* 1 · The three parts */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s1label}</p>
        <h2 className={s.h2}>{p.s1h2}</h2>
        <p className={s.paragraph}>{p.s1p1}</p>
        <div style={grid}>
          {PARTS.map((x) => (
            <div key={x.title} className={`${s.card} ${x.tone}`}>
              <StatusChip kind={x.chip} label={x.chip === "shipping" ? chips.inApp : chips.inDev} />
              <h3>{p[x.title]}</h3>
              <p>
                <b>{p[x.name]}</b>
              </p>
              <p>{p[x.body]}</p>
              <p>
                <b>{p.reliesLabel}</b> {p[x.relies]}
              </p>
              {x.note && <p>{p[x.note]}</p>}
              <p>
                {x.internal ? (
                  <Link href={lh(x.href)}>{p[x.link]}</Link>
                ) : (
                  <a href={x.href} {...A}>
                    {p[x.link]}
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2 · What needs no coordination, and what needs receipts */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s2label}</p>
        <h2 className={s.h2}>{p.s2h2}</h2>
        <p className={s.paragraph}>
          {p.s2p1}{" "}
          <a href={CALM} {...A}>
            Keeping CALM →
          </a>
        </p>
        <p className={s.paragraph}>{p.s2p2}</p>
        <div style={grid}>
          {KINDS.map(([h, b]) => (
            <div key={h} className={`${s.card} ${s.cCyan}`}>
              <h3>{p[h]}</h3>
              <p>{p[b]}</p>
            </div>
          ))}
        </div>
        <div className={s.callout}>
          <p className={s.paragraph}>{p.s2p3}</p>
        </div>
        <p className={s.paragraph}>{p.s2p4}</p>
      </section>

      {/* 3 · The four constraints */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s3label}</p>
        <h2 className={s.h2}>{p.s3h2}</h2>
        <div style={grid}>
          {BUYS.map(([h, b]) => (
            <div key={h} className={`${s.card} ${s.cOk}`}>
              <h3>{p[h]}</h3>
              <p>{p[b]}</p>
            </div>
          ))}
        </div>
        <p className={s.paragraph}>{p.s3p2}</p>
      </section>

      {/* 4 · The lock */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s4label}</p>
        <h2 className={s.h2}>{p.s4h2}</h2>
        <p style={{ margin: "0 0 12px" }}>
          <StatusChip kind="inDev" label={chips.inDev} />
        </p>
        <p className={s.paragraph}>{p.s4p1}</p>
        <p className={s.paragraph}>{p.s4p2}</p>
        <p className={s.paragraph}>{p.s4p3}</p>
        <p className={s.paragraph}>{p.s4p4}</p>
        <div className={`${s.card} ${s.cBrass}`}>
          <h3>{p.owedLabel}</h3>
          <ul style={{ margin: "0 0 0 1.2em", padding: 0 }}>
            {OWED.map((o) => (
              <li key={o} style={{ marginBottom: 6 }}>
                {p[o]}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · The two hard problems: random bytes and separate roads */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.hpLabel}</p>
        <h2 className={s.h2}>{p.hpH2}</h2>
        <p className={s.paragraph}>{p.hpP1}</p>
        <div style={grid}>
          {HARD.map((x) => (
            <div key={x.title} className={`${s.card} ${s.cBrass}`}>
              <h3>{p[x.title]}</h3>
              <p>{p[x.why]}</p>
              <p>
                <b>{p.hpHave}</b> {p[x.have]}
              </p>
              <p>
                <b>{p.hpOpen}</b> {p[x.open]}
              </p>
              <p>
                <a href={x.href} {...A}>
                  {p[x.link]}
                </a>
                {x.link2 && x.href2 && (
                  <>
                    {" · "}
                    <a href={x.href2} {...A}>
                      {p[x.link2]}
                    </a>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 · Next to other work */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s5label}</p>
        <h2 className={s.h2}>{p.s5h2}</h2>
        <p className={s.paragraph}>{p.s5p1}</p>
        <div style={grid}>
          {COMPARE.map(([h, b, href]) => (
            <div key={h} className={s.card}>
              <h3>
                {href ? (
                  <a href={href} {...A}>
                    {p[h]}
                  </a>
                ) : (
                  p[h]
                )}
              </h3>
              <p>{p[b]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7 · The one limits section */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{p.s6label}</p>
        <h2 className={s.h2}>{p.s6h2}</h2>
        <p className={s.paragraph}>{p.s6p1}</p>
        <p className={s.paragraph}>{p.s6p2}</p>
        <p className={s.paragraph}>{p.s6p3}</p>
      </section>

      <section className={s.cta}>
        <p className={s.ctaPara}>{p.ctaPara}</p>
        <div className={s.ctaRow}>
          <a href={KERNEL} {...A} className={`${s.btn} ${s.btnP}`}>
            {p.btnKernel}
          </a>
          <a href={LOCK} {...A} className={`${s.btn} ${s.btnS}`}>
            {p.btnLock}
          </a>
          <Link href={lh("/constitutional-mesh")} className={`${s.btn} ${s.btnS}`}>
            {p.btnMesh}
          </Link>
          <Link href={lh("/standards")} className={`${s.btn} ${s.btnS}`}>
            {p.btnStandards}
          </Link>
          <Link href={lh("/crypto-agility")} className={`${s.btn} ${s.btnS}`}>
            {p.btnCrypto}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
