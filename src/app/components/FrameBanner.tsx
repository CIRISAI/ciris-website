"use client";

// Site-wide announcement: the Holon frame (issue #51), in the reader's locale
// (copy from holonPage.banner*, passed in by the root layout). Hidden on /holon.

import { usePathname } from "next/navigation";
import { delocalizePath, localizedPath } from "@/i18n/config";

export type FrameBannerCopy = Record<string, { strong: string; body: string; cta: string }>;

export default function FrameBanner({ copy }: { copy: FrameBannerCopy }) {
  const { locale, path } = delocalizePath(usePathname() || "/");
  const c = copy[locale] ?? copy.en;
  if (path === "/holon" || !c) return null;

  return (
    <a
      href={localizedPath("/holon", locale)}
      style={{
        position: "relative",
        zIndex: 50,
        display: "block",
        textAlign: "center",
        padding: "9px 16px",
        fontSize: "13px",
        lineHeight: 1.45,
        color: "#e8eaed",
        textDecoration: "none",
        background: "#1b1630",
        borderBottom: "1px solid rgba(167, 139, 250, 0.35)",
      }}
    >
      <b>{c.strong}</b> {c.body}{" "}
      <span style={{ color: "#c4b5fd", fontWeight: 600, whiteSpace: "nowrap" }}>{c.cta} &rarr;</span>
    </a>
  );
}
