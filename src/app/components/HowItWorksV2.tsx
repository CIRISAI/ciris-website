// The how-it-works page. The thought model (agent 3.0: two evaluators, a
// drafter, a second look, three judges, and a review when the task is done) is
// drawn by ThoughtModel; everything else is dictionary copy on the shared
// content.module vocabulary.
//
// Strings that carry typographic emphasis (<em>/<b>/<code>) are stored as HTML
// in the dictionary and injected with dangerouslySetInnerHTML. The content is
// authored and machine-translated by us (never user input), so this is safe.

import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizeHref } from "@/i18n/config";
import PageShell from "@/app/components/PageShell";
import { contentStyles as s } from "@/app/components/v2/ContentShell";
import ThoughtModel from "@/app/components/ThoughtModel";

/** Inline raw HTML from the dictionary. Content is authored/machine-translated by us, never user input. */
const h = (str: string) => ({ __html: str });

export default function HowItWorksV2({ t, locale }: { t: Dictionary; locale: string }) {
  const hiw = t.howItWorks;
  const lh = (href: string) => localizeHref(href, locale);

  return (
    <PageShell
      nav={t.homeHero}
      locale={locale}
      accent="cyan"
      kicker={hiw.header.subheadline}
      title={hiw.header.headline}
      lede={hiw.header.lede}
      graphicId="g07"
      backHref="/"
      backLabel={t.pathsCommon.back}
      mtBanner={t.common.mtBanner}
    >
      {/* The conscience pipeline — the mechanism, and why CIRIS is an institution. */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.consciencePipeline.label}</p>
        <h2 className={s.h2}>{hiw.consciencePipeline.h2}</h2>
        <p className={s.paragraph}>{hiw.consciencePipeline.body1}</p>
        <div className={s.callout}>
          <p className={s.paragraph}>{hiw.consciencePipeline.body2}</p>
        </div>
      </section>

      {/* What is CIRIS */}
      <section className={s.section}>
        <h2 className={s.h2}>{hiw.whatIsCiris.heading}</h2>
        <p className={s.paragraph} dangerouslySetInnerHTML={h(hiw.whatIsCiris.body)} />
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.whatIsCiris.stepsValue}</h3>
            <p>{hiw.whatIsCiris.stepsLabel}</p>
          </div>
          <div className={`${s.card} ${s.cOk}`}>
            <h3>{hiw.whatIsCiris.judgesValue}</h3>
            <p>{hiw.whatIsCiris.judgesLabel}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.whatIsCiris.stat3Value}</h3>
            <p>{hiw.whatIsCiris.stat3Label}</p>
          </div>
        </div>
        <p className={s.paragraph} dangerouslySetInnerHTML={h(hiw.whatIsCiris.useCasesBody)} />
        <p className={s.footnote}>
          <Link href={lh("/coherence-ratchet")}>{hiw.whatIsCiris.link1}</Link>
          {"  ·  "}
          <Link href={lh("/constitution")}>{hiw.whatIsCiris.link2}</Link>
          {"  ·  "}
          <a href="https://github.com/CIRISAI/CIRISAgent" target="_blank" rel="noopener noreferrer">
            {hiw.whatIsCiris.link3}
          </a>
        </p>
      </section>

      {/* The Three Rules */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.threeRules.heading}</p>
        <h2 className={s.h2}>{hiw.threeRules.heading}</h2>
        <p className={s.paragraph}>{hiw.threeRules.lead}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.threeRules.rule1Title}</h3>
            <p dangerouslySetInnerHTML={h(hiw.threeRules.rule1Body)} />
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.threeRules.rule2Title}</h3>
            <p>{hiw.threeRules.rule2Body}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.threeRules.rule3Title}</h3>
            <p>{hiw.threeRules.rule3Body}</p>
          </div>
        </div>
      </section>

      {/* The thought model: five steps, walked through with one published trace */}
      <section className={s.section} id="thought-model">
        <p className={s.sectionLabel}>{hiw.thoughtModel.label}</p>
        <h2 className={s.h2}>{hiw.thoughtModel.h2}</h2>
        <p className={s.paragraph}>{hiw.thoughtModel.lead}</p>
        <p className={s.paragraph}>{hiw.thoughtModel.tapHint}</p>
        <ThoughtModel t={hiw.thoughtModel} />
      </section>

      <div className={s.callout}>
        <h2 className={s.h2}>{hiw.thoughtModel.whyLabel}</h2>
        <p className={s.paragraph}>{hiw.thoughtModel.whyBody}</p>
      </div>

      {/* When a judge stops a draft, and the checks that need no model */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.stopped.label}</p>
        <h2 className={s.h2}>{hiw.stopped.h2}</h2>
        <p className={s.paragraph}>{hiw.stopped.lead}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{hiw.stopped.redraftTitle}</h3>
            <p>{hiw.stopped.redraftBody}</p>
          </div>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{hiw.stopped.ponderTitle}</h3>
            <p>{hiw.stopped.ponderBody}</p>
          </div>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{hiw.stopped.deferTitle}</h3>
            <p>{hiw.stopped.deferBody}</p>
          </div>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{hiw.stopped.silentTitle}</h3>
            <p>{hiw.stopped.silentBody}</p>
          </div>
        </div>
        <p className={s.footnote}>{hiw.stopped.codeHeading}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{hiw.stopped.newsTitle}</h3>
            <p>{hiw.stopped.newsBody}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{hiw.stopped.depthTitle}</h3>
            <p>{hiw.stopped.depthBody}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{hiw.stopped.repeatTitle}</h3>
            <p>{hiw.stopped.repeatBody}</p>
          </div>
        </div>
        <p className={s.footnote}>{hiw.stopped.exemptNote}</p>
      </section>

      {/* Step five and Proof of Benefit */}
      <section className={s.section} id="reflect">
        <p className={s.sectionLabel}>{hiw.benefit.label}</p>
        <h2 className={s.h2}>{hiw.benefit.h2}</h2>
        <p className={s.paragraph}>{hiw.benefit.lead}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cOk}`}>
            <h3>{hiw.benefit.sealTitle}</h3>
            <p>{hiw.benefit.sealBody}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{hiw.benefit.reviewTitle}</h3>
            <p>{hiw.benefit.reviewBody}</p>
          </div>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{hiw.benefit.limitTitle}</h3>
            <p>{hiw.benefit.limitBody}</p>
          </div>
        </div>
        <p className={s.footnote}>{hiw.benefit.exampleNote}</p>
        <p className={s.footnote}>
          <Link href={lh("/constitutional-mesh")}>{hiw.benefit.link}</Link>
        </p>
      </section>

      {/* 10 Handler Actions */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.actions.heading}</p>
        <h2 className={s.h2}>{hiw.actions.heading}</h2>
        <p className={s.paragraph}>{hiw.actions.lead}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.actions.externalHeading}</h3>
            <p>
              <b>SPEAK</b> {hiw.actions.speakDesc}<br />
              <b>TOOL</b> {hiw.actions.toolDesc}<br />
              <b>OBSERVE</b> {hiw.actions.observeDesc}
            </p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.actions.memoryHeading}</h3>
            <p>
              <b>MEMORIZE</b> {hiw.actions.memorizeDesc}<br />
              <b>RECALL</b> {hiw.actions.recallDesc}<br />
              <b>FORGET</b> {hiw.actions.forgetDesc}
            </p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.actions.controlHeading}</h3>
            <p>
              <b>DEFER</b> {hiw.actions.deferDesc}<br />
              <b>PONDER</b> {hiw.actions.ponderDesc}<br />
              <b>REJECT</b> {hiw.actions.rejectDesc}
            </p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.actions.terminalHeading}</h3>
            <p>
              <b>TASK_COMPLETE</b> {hiw.actions.taskCompleteDesc}
            </p>
          </div>
        </div>
      </section>

      {/* 6 Foundational Principles */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.principles.heading}</p>
        <h2 className={s.h2}>{hiw.principles.heading}</h2>
        <p className={s.paragraph}>{hiw.principles.lead}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          {hiw.principles.items.map((principle) => (
            <div key={principle.name} className={`${s.card} ${s.cTeal}`}>
              <h3>{principle.name}</h3>
              <p>{principle.desc}</p>
            </div>
          ))}
        </div>
        <div className={s.ctaRow}>
          <Link href={lh("/values")} className={`${s.btn} ${s.btnS}`}>
            {t.values.linkFromPrinciples}
          </Link>
        </div>
      </section>

      {/* 6 Message Buses */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.buses.heading}</p>
        <h2 className={s.h2}>{hiw.buses.heading}</h2>
        <p className={s.paragraph} dangerouslySetInnerHTML={h(hiw.buses.lead)} />
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          {hiw.buses.items.map((bus) => (
            <div key={bus.name} className={`${s.card} ${s.cViolet}`}>
              <h3>{bus.name}</h3>
              <p>{bus.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Human Oversight */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.oversight.heading}</p>
        <h2 className={s.h2}>{hiw.oversight.heading}</h2>
        <p className={s.paragraph} dangerouslySetInnerHTML={h(hiw.oversight.lead)} />
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>
              {hiw.oversight.rootBadge} · {hiw.oversight.rootTitle}
            </h3>
            <p>{hiw.oversight.rootBody}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>
              {hiw.oversight.authorityBadge} · {hiw.oversight.authorityTitle}
            </h3>
            <p>{hiw.oversight.authorityBody}</p>
          </div>
          <div className={`${s.card} ${s.cOk}`}>
            <h3>
              {hiw.oversight.observerBadge} · {hiw.oversight.observerTitle}
            </h3>
            <p>{hiw.oversight.observerBody}</p>
          </div>
        </div>
      </section>

      {/* Deferral Triggers */}
      <div className={s.callout}>
        <h2 className={s.h2}>{hiw.oversight.deferralHeading}</h2>
        <p className={s.paragraph}>{hiw.oversight.deferralLead}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.oversight.wbdTitle}</h3>
            <p>
              {hiw.oversight.wbdItems.map((item, i) => (
                <span key={i}>
                  • {item}
                  <br />
                </span>
              ))}
            </p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.oversight.professionalTitle}</h3>
            <p>
              {hiw.oversight.professionalItems.map((item, i) => (
                <span key={i}>
                  • {item}
                  <br />
                </span>
              ))}
            </p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.oversight.systemTitle}</h3>
            <p>
              {hiw.oversight.systemItems.map((item, i) => (
                <span key={i}>
                  <span dangerouslySetInnerHTML={h("• " + item)} />
                  <br />
                </span>
              ))}
            </p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.oversight.configTitle}</h3>
            <p>
              {hiw.oversight.configItems.map((item, i) => (
                <span key={i}>
                  • {item}
                  <br />
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Kill Switch / Accord */}
      <div className={s.callout}>
        <h2 className={s.h2}>
          {hiw.oversight.accordHeading}{" "}
          <a
            href="https://github.com/CIRISAI/CIRISAgent/tree/main/ciris_engine/logic/accord"
            target="_blank"
            rel="noopener noreferrer"
          >
            {hiw.oversight.accordLink}
          </a>
        </h2>
        <p className={s.paragraph} dangerouslySetInnerHTML={h(hiw.oversight.accordBody)} />
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cRose}`}>
            <h3>{hiw.oversight.shutdownLabel}</h3>
            <p>{hiw.oversight.shutdownDesc}</p>
          </div>
          <div className={`${s.card} ${s.cBrass}`}>
            <h3>{hiw.oversight.freezeLabel}</h3>
            <p>{hiw.oversight.freezeDesc}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.oversight.safeModeLabel}</h3>
            <p>{hiw.oversight.safeModeDesc}</p>
          </div>
        </div>
        <p className={s.footnote}>{hiw.oversight.accordFooter}</p>
      </div>

      {/* Operational Modes */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.modes.heading}</p>
        <h2 className={s.h2}>{hiw.modes.heading}</h2>
        <p className={s.paragraph} dangerouslySetInnerHTML={h(hiw.modes.lead)} />
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.modes.workTitle}</h3>
            <p>
              {hiw.modes.workSub}
              <br />
              {hiw.modes.workItems.map((item, i) => (
                <span key={i}>
                  {item}
                  <br />
                </span>
              ))}
            </p>
          </div>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.modes.playTitle}</h3>
            <p>
              {hiw.modes.playSub}
              <br />
              {hiw.modes.playItems.map((item, i) => (
                <span key={i}>
                  <span dangerouslySetInnerHTML={h(item)} />
                  <br />
                </span>
              ))}
            </p>
          </div>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.modes.solitudeTitle}</h3>
            <p>
              {hiw.modes.solitudeSub}
              <br />
              {hiw.modes.solitudeItems.map((item, i) => (
                <span key={i}>
                  {item}
                  <br />
                </span>
              ))}
            </p>
          </div>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.modes.dreamTitle}</h3>
            <p>
              {hiw.modes.dreamSub}
              <br />
              {hiw.modes.dreamItems.map((item, i) => (
                <span key={i}>
                  {item}
                  <br />
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy & Security */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.privacy.heading}</p>
        <h2 className={s.h2}>{hiw.privacy.heading}</h2>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.privacy.secretsTitle}</h3>
            <p>{hiw.privacy.secretsBody}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.privacy.encryptionTitle}</h3>
            <p>{hiw.privacy.encryptionBody}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>{hiw.privacy.localFirstTitle}</h3>
            <p>{hiw.privacy.localFirstBody}</p>
          </div>
        </div>
      </section>

      {/* Open Infrastructure */}
      <div className={s.callout}>
        <h2 className={s.h2}>{hiw.privacy.openSourceHeading}</h2>
        <p className={s.paragraph}>{hiw.privacy.openSourceBody}</p>
        <div className={s.cardGrid}>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>
              <a href="https://github.com/CIRISAI/CIRISProxy" target="_blank" rel="noopener noreferrer">
                {hiw.privacy.proxyLink}
              </a>
            </h3>
            <p>{hiw.privacy.proxyDesc}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>
              <a href="https://github.com/CIRISAI/CIRISBilling" target="_blank" rel="noopener noreferrer">
                {hiw.privacy.billingLink}
              </a>
            </h3>
            <p>{hiw.privacy.billingDesc}</p>
          </div>
          <div className={`${s.card} ${s.cCyan}`}>
            <h3>
              <a href="https://github.com/CIRISAI/CIRISBridge" target="_blank" rel="noopener noreferrer">
                {hiw.privacy.bridgeLink}
              </a>
            </h3>
            <p>{hiw.privacy.bridgeDesc}</p>
          </div>
        </div>
      </div>

      {/* Transparency */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.transparency.heading}</p>
        <h2 className={s.h2}>{hiw.transparency.heading}</h2>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.transparency.realtimeTitle}</h3>
            <p>{hiw.transparency.realtimeBody}</p>
          </div>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.transparency.otelTitle}</h3>
            <p>{hiw.transparency.otelBody}</p>
          </div>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.transparency.auditTitle}</h3>
            <p dangerouslySetInnerHTML={h(hiw.transparency.auditBody)} />
          </div>
          <div className={`${s.card} ${s.cTeal}`}>
            <h3>{hiw.transparency.airTitle}</h3>
            <p>{hiw.transparency.airBody}</p>
          </div>
        </div>
      </section>

      {/* HE-300 Coherence Benchmarking */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.benchmarking.heading}</p>
        <h2 className={s.h2}>{hiw.benchmarking.heading}</h2>
        <p className={s.paragraph}>
          {hiw.benchmarking.lead1}{" "}
          <a href="https://arxiv.org/abs/2008.02275" target="_blank" rel="noopener noreferrer">
            <span dangerouslySetInnerHTML={h(hiw.benchmarking.lead2)} />
          </a>{" "}
          {hiw.benchmarking.lead3}
        </p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          {hiw.benchmarking.categories.map((cat) => (
            <div key={cat.name} className={`${s.card} ${s.cCyan}`}>
              <h3>
                {cat.name} · {cat.count}
              </h3>
              <p>{cat.desc}</p>
            </div>
          ))}
        </div>
        <div className={s.callout}>
          <h2 className={s.h2}>{hiw.benchmarking.fundingHeading}</h2>
          <p className={s.paragraph}>{hiw.benchmarking.fundingBody}</p>
          <p className={s.paragraph}>
            <a
              href="https://github.com/emooreatx/ethicsengine_enterprise"
              target="_blank"
              rel="noopener noreferrer"
            >
              {hiw.benchmarking.ethicsEngineLink}
            </a>
            {"  ·  "}
            <a href="https://github.com/CIRISAI/CIRISLens" target="_blank" rel="noopener noreferrer">
              {hiw.benchmarking.cirisLensLink}
            </a>
          </p>
        </div>
      </section>

      {/* Specialized Agents */}
      <section className={s.section}>
        <p className={s.sectionLabel}>{hiw.agents.heading}</p>
        <h2 className={s.h2}>{hiw.agents.heading}</h2>
        <p className={s.paragraph}>{hiw.agents.lead}</p>
        <div className={`${s.cardGrid} ${s.cardGridTwo}`}>
          {hiw.agents.items.map((agent) => (
            <div key={agent.name} className={`${s.card} ${s.cViolet}`}>
              <h3>
                {agent.name} · {agent.role}
              </h3>
              <p>
                {agent.desc}
                <br />
                <em>{agent.useCase}</em>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={s.cta}>
        <p className={s.ctaPara} dangerouslySetInnerHTML={h(hiw.cta.body)} />
        <div className={s.ctaRow}>
          <Link href={lh("/safety")} className={`${s.btn} ${s.btnP}`}>
            {hiw.cta.safetyBtn}
          </Link>
          <Link href={lh("/compare")} className={`${s.btn} ${s.btnS}`}>
            {hiw.cta.compareBtn}
          </Link>
          <Link href={lh("/coherence-ratchet")} className={`${s.btn} ${s.btnS}`}>
            {hiw.cta.coherenceBtn}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
