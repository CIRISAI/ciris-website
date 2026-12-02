"use client";

// Site-wide announcement: the Holon frame (issue #51). English pages only until
// the page is translated; hidden on /holon itself.

import { usePathname } from "next/navigation";
import { delocalizePath } from "@/i18n/config";

export default function FrameBanner() {
  const { locale, path } = delocalizePath(usePathname() || "/");
  if (locale !== "en" || path === "/holon") return null;

  return (
    <a
      href="/holon"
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
      <b>The frame: matter and the horizon from one number.</b> A candidate grand unified theory,
      written down before it was run.{" "}
      <span style={{ color: "#c4b5fd", fontWeight: 600, whiteSpace: "nowrap" }}>
        Read the announcement &rarr;
      </span>
    </a>
  );
}
