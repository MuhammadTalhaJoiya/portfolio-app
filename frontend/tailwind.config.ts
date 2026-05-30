import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent:           "var(--color-accent)",
        "accent-dim":     "var(--color-accent-dim)",
        "accent-border":  "var(--color-accent-border)",
        surface:          "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        "surface-inset":  "var(--color-surface-inset)",
        "text-primary":   "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-tertiary":  "var(--color-text-tertiary)",
        border:           "var(--color-border)",
        "border-strong":  "var(--color-border-strong)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body:    ["var(--font-body)"],
        mono:    ["var(--font-mono)"],
      },
      fontSize: {
        display:  ["var(--text-display)",  { lineHeight: "1.0" }],
        headline: ["var(--text-headline)", { lineHeight: "1.1" }],
        title:    ["var(--text-title)",    { lineHeight: "1.3" }],
        body:     ["var(--text-body)",     { lineHeight: "1.65" }],
        label:    ["var(--text-label)",    { lineHeight: "1.4", letterSpacing: "0.05em" }],
        mono:     ["var(--text-mono)",     { lineHeight: "1.5" }],
      },
      maxWidth: {
        layout: "72rem",
        prose:  "68ch",
      },
      boxShadow: {
        lift:     "0 8px 24px oklch(0.16 0.010 145 / 0.08), 0 2px 6px oklch(0.16 0.010 145 / 0.05)",
        "lift-lg":"0 16px 48px oklch(0.16 0.010 145 / 0.10), 0 4px 12px oklch(0.16 0.010 145 / 0.06)",
        card:     "0 1px 4px oklch(0.16 0.010 145 / 0.06)",
      },
      gridTemplateColumns: {
        detail: "1fr 18rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        std:        "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
