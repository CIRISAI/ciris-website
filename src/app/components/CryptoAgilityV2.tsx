// Cited landing page (/crypto-agility), localized. The public face of the CIRIS
// Crypto Agility Plan (CCAP, CIRISAI/CIRISStandards ccap/CCAP.md): the NSA and
// NIST post-quantum deadlines, what CIRIS signs and seals with today, where it
// differs from CNSA 2.0 (it makes no CNSA 2.0 claim), how history crosses a
// suite change, and what the plan says a break costs. Every CIRIS statement
// here is in CCAP; every date is in the NSA CNSA 2.0 FAQ v2.2 (October 2026),
// CNSSP 15, or NIST IR 8547 (final, October 2026). Prose from t.cryptoAgility;
// citation URLs stay in code, as on the other cited pages.

import type { Dictionary } from "@/i18n/dictionaries";
import { DEFAULT_LOCALE, localizeHref } from "@/i18n/config";
import Link from "next/link";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";

const A = { target: "_blank", rel: "noopener noreferrer" } as const;

const STANDARDS = "https://github.com/CIRISAI/CIRISStandards";
const CCAP = `${STANDARDS}/blob/main/ccap/CCAP.md`;

// Same order as src1..src7.
const SOURCES: { key: `src${1 | 2 | 3 | 4 | 5 | 6 | 7}`; href: string }[] = [
  {
    key: "src1",
    href: "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cryptography-Resource-Hub/Article-Display/Article/4616296/post-quantum-cryptography-a-digital-armor/",
  },
  {
    key: "src2",
    href: "https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0__FAQ_v2.2.PDF",
  },
  { key: "src3", href: "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cybersecurity-Resources/" },
  { key: "src4", href: "https://csrc.nist.gov/pubs/ir/8547/final" },
  { key: "src5", href: "https://csrc.nist.gov/pubs/fips/204/final" },
  { key: "src6", href: "https://www.rfc-editor.org/rfc/rfc10073" },
  { key: "src7", href: "https://datatracker.ietf.org/doc/draft-connolly-cfrg-xwing-kem/" },
];

const DEADLINES = [
  { title: "d1Title", body: "d1Body" },
  { title: "d2Title", body: "d2Body" },
  { title: "d3Title", body: "d3Body" },
  { title: "d4Title", body: "d4Body" },
] as const;

const BREAKS = [
  { title: "b1Title", body: "b1Body", accent: s.cTeal },
  { title: "b2Title", body: "b2Body", accent: s.cCyan },
  { title: "b3Title", body: "b3Body", accent: s.cViolet },
  { title: "b4Title", body: "b4Body", accent: s.cCyan },
] as const;

export default function CryptoAgilityV2({ t, locale }: { t: Dictionary; locale: string }) {
  const c = t.cryptoAgility;
  const lh = (href: string) => localizeHref(href, locale);

  return (
    <PageShell
      nav={t.homeHero}
      locale={locale}
      accent="cyan"
      kicker={c.kicker}
      title={c.title}
      lede={c.lede}
      backHref="/"
      backLabel={t.pathsCommon.back}
      mtBanner={locale !== DEFAULT_LOCALE ? t.common.mtBanner : undefined}
    >
      {/* 1 · The deadlines, as the NSA and NIST state them */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{c.s1label}</p>
        <h2 className={s.h2}>{c.s1h2}</h2>
        <p className={s.paragraph}>{c.s1p1}</p>
        <div className={s.cardGrid}>
          {DEADLINES.map((d) => (
            <div key={d.title} className={`${s.card} ${s.cViolet}`}>
              <h3>{c[d.title]}</h3>
              <p>{c[d.body]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2 · What CIRIS signs and seals with today (CCAP section 1) */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{c.s2label}</p>
        <h2 className={s.h2}>{c.s2h2}</h2>
        <p className={s.paragraph}>{c.s2p1}</p>
        <p className={s.paragraph}>{c.s2p2}</p>
      </section>

      {/* 3 · Where CIRIS differs from CNSA 2.0, stated plainly */}
      <div className={s.callout}>
        <p className={s.sectionLabel}>{c.s3label}</p>
        <h2 className={s.h2}>{c.s3h2}</h2>
        <p className={s.paragraph}>{c.s3p1}</p>
        <p className={s.paragraph}>{c.s3p2}</p>
      </div>

      {/* 4 · How history crosses a suite change (CCAP section 2) */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{c.s4label}</p>
        <h2 className={s.h2}>{c.s4h2}</h2>
        <p className={s.paragraph}>{c.s4p1}</p>
        <p className={s.paragraph}>{c.s4p2}</p>
      </section>

      {/* 5 · What a break costs today (CCAP section 3, selected rows) */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{c.s5label}</p>
        <h2 className={s.h2}>{c.s5h2}</h2>
        <p className={s.paragraph}>{c.s5p1}</p>
        <div className={s.cardGrid}>
          {BREAKS.map((b) => (
            <div key={b.title} className={`${s.card} ${b.accent}`}>
              <h3>{c[b.title]}</h3>
              <p>{c[b.body]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 · The one limits section (CCAP sections 4, 5, 7, 8) */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{c.s6label}</p>
        <h2 className={s.h2}>{c.s6h2}</h2>
        <p className={s.paragraph}>{c.s6p1}</p>
        <p className={s.sectionLabel}>{c.sourcesLabel}</p>
        {SOURCES.map((src) => (
          <p key={src.key} className={s.footnote}>
            <a href={src.href} {...A}>
              {c[src.key]}
            </a>
          </p>
        ))}
      </section>

      <section className={s.cta}>
        <p className={s.ctaPara}>{c.ctaPara}</p>
        <div className={s.ctaRow}>
          <a href={CCAP} {...A} className={`${s.btn} ${s.btnP}`}>
            {c.btnCcap}
          </a>
          <a href={STANDARDS} {...A} className={`${s.btn} ${s.btnS}`}>
            {c.btnStandards}
          </a>
          <Link href={lh("/security/post-quantum-kill-switch")} className={`${s.btn} ${s.btnS}`}>
            {c.btnKillSwitch}
          </Link>
          <Link href={lh("/verification")} className={`${s.btn} ${s.btnS}`}>
            {c.btnVerification}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
