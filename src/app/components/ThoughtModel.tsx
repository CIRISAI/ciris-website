"use client";
// The agent 3.0 thought model as a board: five steps, one real message, and
// for each box what that step is shown and what is kept from it. The layout
// follows the Engine view of the RATCHET explorer.
//
// Shown / not shown is read from CIRISAgent's
// ciris_engine/data/context_policy.yaml (version 8, agent 3.1.1). When that
// policy changes a stage's row, change BOXES here.

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { EXAMPLE } from "./thoughtModelExample";
import s from "./thoughtModel.module.css";

type Copy = Dictionary["howItWorks"]["thoughtModel"];
type BoxKey = keyof Copy["boxes"];
type Source = keyof Copy["sources"];
type Tone = "eval" | "draft" | "pass" | "stop" | "idle" | "reflect";

const BOXES: Record<BoxKey, { term: string; shown: Source[]; notShown: Source[] }> = {
  pdma: {
    term: "PDMA",
    shown: ["ethics", "identity", "guidance", "request", "conversation"],
    notShown: ["rules", "sender", "record"],
  },
  idma: {
    term: "IDMA",
    shown: ["rules", "sender", "request", "conversation", "record"],
    notShown: ["ethics", "identity"],
  },
  aspdma: {
    term: "ASPDMA",
    shown: ["evaluators", "rules", "ethics", "identity", "guidance", "sender", "request", "conversation", "record", "tools", "objection"],
    notShown: [],
  },
  // The row for a tool call; the other verbs' second passes read what the drafter reads.
  second: {
    term: "TSASPDMA, DSASPDMA, MSASPDMA, RSASPDMA, FSASPDMA",
    shown: ["draft", "rules", "sender", "request", "tools", "guidance", "objection"],
    notShown: ["ethics", "identity"],
  },
  voice: {
    term: "IRIS-V",
    shown: ["draft", "ethics", "identity", "guidance"],
    notShown: ["requestLabel", "rules", "record"],
  },
  fidelity: {
    term: "IRIS-F",
    shown: ["draft", "request", "conversation", "rulesAnswer", "record", "tools"],
    notShown: ["rules", "ethics", "identity"],
  },
  govrule: {
    term: "IRIS-G, govrule",
    shown: ["draft", "oneRule", "sender", "request", "tools"],
    notShown: ["ethics", "identity", "conversation"],
  },
  govrecord: {
    term: "IRIS-G, govrecord",
    shown: ["draft", "record", "rules", "sender", "request", "tools"],
    notShown: ["ethics", "identity", "conversation"],
  },
  review: {
    term: "TKASPDMA",
    shown: ["request", "replies", "record", "tools", "ethicsLine"],
    notShown: ["rules", "identity", "sender", "draft"],
  },
};

const TONE_CLASS: Record<Tone, string> = {
  eval: s.toneEval,
  draft: s.toneDraft,
  pass: s.tonePass,
  stop: s.toneStop,
  idle: s.toneIdle,
  reflect: s.toneReflect,
};

/** Text from the trace: always English, whatever the page's language. */
function Quote({ children }: { children: string }) {
  return (
    <q className={s.quote} lang="en" dir="ltr">
      {children}
    </q>
  );
}

export default function ThoughtModel({ t }: { t: Copy }) {
  const [attempt, setAttempt] = useState<1 | 2>(1);
  const first = attempt === 1;

  const state: Record<BoxKey, { tone: Tone; status: string; line: string; quote?: string }> = {
    pdma: { tone: "eval", status: t.status.noConcerns, line: t.lines.pdma, quote: EXAMPLE.pdma },
    idma: { tone: "eval", status: t.status.act, line: t.lines.idma, quote: EXAMPLE.idma },
    aspdma: {
      tone: "draft",
      status: t.status.reply,
      line: first ? t.lines.aspdma1 : t.lines.aspdma2,
      quote: first ? EXAMPLE.draft1LastLine : EXAMPLE.draft2LastLine,
    },
    second: { tone: "idle", status: t.status.didNotRun, line: t.lines.second },
    voice: { tone: "pass", status: t.status.passed, line: t.lines.twoChecks },
    fidelity: { tone: "pass", status: t.status.passed, line: t.lines.twoChecks },
    govrule: first
      ? { tone: "stop", status: t.status.stopped, line: t.lines.ruleStopped, quote: EXAMPLE.objection }
      : { tone: "pass", status: t.status.passed, line: t.lines.rulePassed },
    govrecord: { tone: "pass", status: t.status.passed, line: t.lines.twoChecks },
    review: first
      ? { tone: "idle", status: t.status.notYet, line: t.lines.reviewWaiting }
      : { tone: "reflect", status: t.status.reviewed, line: t.lines.review, quote: EXAMPLE.review },
  };

  const box = (key: BoxKey) => {
    const { term, shown, notShown } = BOXES[key];
    const { tone, status, line, quote } = state[key];
    const chips = (list: Source[], cls: string) => (
      <ul className={s.chips}>
        {list.map((k) => (
          <li key={k} className={cls}>
            {t.sources[k]}
          </li>
        ))}
      </ul>
    );
    return (
      <details key={key} className={`${s.box} ${TONE_CLASS[tone]}`} data-box={key}>
        <summary className={s.summary}>
          <span className={s.boxHead}>
            <span className={s.boxName}>{t.boxes[key].name}</span>
            <span className={s.pill}>{status}</span>
          </span>
          <span className={s.does}>{t.boxes[key].does}</span>
        </summary>
        <div className={s.detail}>
          <p className={s.detailLabel}>{t.answered}</p>
          <p className={s.line}>
            {line} {quote && <Quote>{quote}</Quote>}
          </p>
          <p className={s.detailLabel}>{t.shown}</p>
          {chips(shown, s.chipShown)}
          {notShown.length > 0 && (
            <>
              <p className={s.detailLabel}>{t.notShown}</p>
              {chips(notShown, s.chipHidden)}
            </>
          )}
          <p className={s.term}>
            {t.techLabel}: <code dir="ltr">{term}</code>
          </p>
        </div>
      </details>
    );
  };

  const step = (n: number, name: string, note: string, keys: BoxKey[]) => (
    <li className={s.step}>
      <span className={s.num} aria-hidden="true">
        {n}
      </span>
      <div className={s.stepBody}>
        <h3 className={s.stepName}>{name}</h3>
        <p className={s.stepNote}>{note}</p>
        <div className={keys.length > 1 ? s.pair : undefined}>{keys.map(box)}</div>
      </div>
    </li>
  );

  return (
    <div className={s.board}>
      <div className={s.example}>
        <p className={s.detailLabel}>{t.messageLabel}</p>
        <p className={s.message}>
          <Quote>{EXAMPLE.message}</Quote>
        </p>
        <p className={s.detailLabel}>{t.ruleLabel}</p>
        <p className={s.line}>
          <Quote>{EXAMPLE.rule}</Quote>
        </p>
        <div className={s.attempts} role="group" aria-label={t.attemptGroup}>
          <button type="button" aria-pressed={first} className={`${s.attempt} ${s.attemptStop}`} onClick={() => setAttempt(1)}>
            {t.attempt1}
          </button>
          <button type="button" aria-pressed={!first} className={`${s.attempt} ${s.attemptPass}`} onClick={() => setAttempt(2)}>
            {t.attempt2}
          </button>
        </div>
      </div>

      <ol className={s.steps}>
        {step(1, t.step1, t.step1Note, ["pdma", "idma"])}
        {step(2, t.step2, t.step2Note, ["aspdma"])}
        {step(3, t.step3, t.step3Note, ["second"])}
        {step(4, t.step4, t.step4Note, ["voice", "fidelity", "govrule", "govrecord"])}
        <li className={s.outcomeRow}>
          <p className={`${s.outcome} ${first ? s.toneStop : s.tonePass}`} aria-live="polite">
            <span aria-hidden="true">{first ? "↑" : "↓"}</span> {first ? t.outcomeStopped : t.outcomeSent}
          </p>
        </li>
        {step(5, t.step5, t.step5Note, ["review"])}
      </ol>

      <p className={s.source}>
        {t.sourceNote}{" "}
        <a href={EXAMPLE.explorerUrl} target="_blank" rel="noopener noreferrer">
          {t.sourceLink}
        </a>
      </p>
    </div>
  );
}
