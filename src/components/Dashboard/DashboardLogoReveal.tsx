"use client";

import React, { useEffect, useState } from "react";

/**
 * Editorial entrance logo reveal using the real TUTO brand logo (/logo-white.png).
 * Runs once per session and respects prefers-reduced-motion.
 */
export default function DashboardLogoReveal() {
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;

    const alreadyShown = sessionStorage.getItem("tuto_logo_revealed");
    if (alreadyShown) return;

    sessionStorage.setItem("tuto_logo_revealed", "1");
    setVisible(true);
    const t0 = requestAnimationFrame(() => setEntered(true));
    const t1 = setTimeout(() => setFading(true), 780);
    const t2 = setTimeout(() => setVisible(false), 1150);
    return () => {
      cancelAnimationFrame(t0);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "var(--night, #120d0d)",
        display: "grid",
        placeItems: "center",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          transform: fading ? "translateY(-10px) scale(0.97)" : entered ? "translateY(0) scale(1)" : "translateY(8px) scale(0.9)",
          opacity: entered ? 1 : 0,
          transition: "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-white.png"
          alt="TUTO"
          style={{ width: 82, height: 82, objectFit: "contain" }}
        />
        <span
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: 28,
            letterSpacing: entered ? "0.18em" : "0.08em",
            color: "var(--on-night, #f2eeec)",
            fontWeight: 700,
            transition: "letter-spacing 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          TUTO<span style={{ color: "var(--red, #c8102e)" }}>.</span>
        </span>
        <span
          style={{
            display: "block",
            height: 2,
            width: entered ? 64 : 0,
            background: "var(--red, #c8102e)",
            borderRadius: 2,
            transition: "width 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--on-night-muted, #a89f9b)",
            opacity: entered ? 1 : 0,
            transition: "opacity 0.45s ease 0.18s",
          }}
        >
          Learn · Understand · Excel
        </span>
      </div>
    </div>
  );
}
