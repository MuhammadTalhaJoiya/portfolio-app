import type { Metadata } from "next";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "About",
  description: "Muhammad Talha — software engineer, background, and approach.",
};

export default function AboutPage() {
  return (
    <main
      style={{
        maxWidth: "72rem",
        margin: "0 auto",
        padding: "clamp(2.5rem, 5vw, 4.5rem) 1.25rem clamp(4rem, 8vw, 6rem)",
      }}
    >
      <div style={{ maxWidth: "52rem" }}>
        {/* Mono label */}
        <RevealOnScroll>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-text-tertiary)",
              letterSpacing: "0.05em",
              margin: "0 0 1.5rem",
            }}
          >
            // about
          </p>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "var(--color-text-primary)",
              margin: "0 0 2.5rem",
            }}
          >
            Muhammad Talha
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <div
            style={{
              borderTop: "1px solid var(--color-border)",
              paddingTop: "2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "var(--color-text-secondary)",
                maxWidth: "58ch",
                margin: 0,
              }}
            >
              Software engineer focused on building reliable, well-crafted
              systems. I work primarily in backend architecture and APIs, with
              enough frontend fluency to care about the full experience.
            </p>

            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "var(--color-text-secondary)",
                maxWidth: "58ch",
                margin: 0,
              }}
            >
              I value code that communicates its intent, systems that hold up
              under real load, and interfaces that respect the person using them.
            </p>
          </div>
        </RevealOnScroll>

        {/* View work link */}
        <RevealOnScroll delay={0.15}>
          <div style={{ marginTop: "3rem" }}>
            <Link
              href="/projects"
              className="about-cta group"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "0.9375rem",
                letterSpacing: "-0.01em",
                color: "var(--color-text-primary)",
                textDecoration: "none",
                borderBottom: "1px solid var(--color-border)",
                paddingBottom: "2px",
              }}
            >
              View work
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="group-hover:translate-x-1"
                style={{ transition: "transform 150ms ease" }}
              >
                <path d="M2 6.5h9M8 3l3 3.5-3 3.5" />
              </svg>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </main>
  );
}
