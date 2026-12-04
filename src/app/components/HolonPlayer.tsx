"use client";

// The live Holon model at the top of /holon. Before a click it is the still the
// engine drew, with a play mark; a click runs the model in place (the ladder page
// allows framing). The plain link under it stays as the fallback, and the still
// plus its alt text keep the page readable when printed or read as text only.

import { useState } from "react";

export default function HolonPlayer({
  src,
  still,
  alt,
  label,
}: {
  src: string;
  still: string;
  alt: string;
  label: string;
}) {
  const [running, setRunning] = useState(false);

  if (running) {
    return (
      <iframe
        src={src}
        title={label}
        allow="fullscreen"
        allowFullScreen
        style={{
          display: "block",
          width: "100%",
          height: "min(78vh, 720px)",
          border: 0,
          borderRadius: 12,
          background: "#000",
        }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setRunning(true)}
      aria-label={label}
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        padding: 0,
        border: 0,
        borderRadius: 12,
        overflow: "hidden",
        cursor: "pointer",
        background: "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={still}
        alt={alt}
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
    </button>
  );
}
