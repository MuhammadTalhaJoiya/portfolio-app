"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import TechBadge from "@/components/TechBadge";
import RevealOnScroll from "@/components/RevealOnScroll";
import type { ProjectListItem } from "@/lib/api";

// ─────────────────────────────────────────────────────────────
// Hero entrance animation helper
// ─────────────────────────────────────────────────────────────

function heroVariant(delay: number, reduce: boolean) {
  return {
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0.01 : 0.65,
      delay: reduce ? 0 : delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  };
}

// ─────────────────────────────────────────────────────────────
// HomeHero — pure client component, receives data as props
// ─────────────────────────────────────────────────────────────

interface HomeHeroProps {
  featuredProjects: ProjectListItem[];
}

export default function HomeHero({ featuredProjects }: HomeHeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const reduce = !!shouldReduceMotion;

  const [primary, ...rest] = featuredProjects;

  return (
    <>
      {/* ─────────────────────────────────────────
          Hero
          ───────────────────────────────────────── */}
      <section
        aria-label="Introduction"
        style={{
          minHeight: "calc(100svh - 3.5rem)",
          display: "flex",
          alignItems: "center",
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "clamp(3rem, 8vw, 6rem) 1.25rem clamp(2.5rem, 6vw, 5rem)",
          position: "relative",
        }}
      >
        <div style={{ width: "100%", maxWidth: "56rem" }}>
          {/* Mono role label */}
          <motion.div {...heroVariant(0, reduce)}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-mono)",
                color: "var(--color-accent)",
                letterSpacing: "0.06em",
                marginBottom: "1.75rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "var(--color-border-strong)" }}>01</span>
              <span
                style={{
                  width: "1.5rem",
                  height: "1px",
                  background: "var(--color-accent)",
                  display: "inline-block",
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              software engineer
            </p>
          </motion.div>

          {/* Display headline */}
          <motion.h1
            {...heroVariant(0.15, reduce)}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-display)",
              fontWeight: 700,
              lineHeight: 0.96,
              letterSpacing: "-0.03em",
              color: "var(--color-text-primary)",
              margin: "0 0 1.75rem",
            }}
          >
            Building systems
            <br />
            <span
              style={{
                fontWeight: 300,
                color: "var(--color-text-secondary)",
              }}
            >
              that hold up.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...heroVariant(0.25, reduce)}
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.7,
              color: "var(--color-text-secondary)",
              maxWidth: "50ch",
              margin: "0 0 2.5rem",
            }}
          >
            I&rsquo;m Muhammad Talha &mdash; full-stack engineer focused on
            backend architecture, data pipelines, and the kind of frontend work
            that doesn&rsquo;t embarrass the engineering.
          </motion.p>

          {/* CTA row */}
          <motion.div
            {...heroVariant(0.4, reduce)}
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1.25rem",
            }}
          >
            <motion.div
              whileHover={reduce ? {} : { scale: 1.02 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
            >
              <Link
                href="/projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  letterSpacing: "-0.01em",
                  color: "var(--color-surface)",
                  background: "var(--color-text-primary)",
                  padding: "0.625rem 1.25rem",
                  borderRadius: "4px",
                  textDecoration: "none",
                  transition: "background 200ms ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--color-text-primary)";
                }}
              >
                View work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </Link>
            </motion.div>

            {/* Status indicator */}
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-mono)",
                color: "var(--color-text-secondary)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                letterSpacing: "0.02em",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--color-accent)",
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              open to opportunities
            </span>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            {...heroVariant(0.55, reduce)}
            style={{
              marginTop: "clamp(2.5rem, 5vw, 4rem)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
            aria-hidden="true"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: "var(--color-border-strong)" }}
            >
              <path d="M7 2v10M3 8l4 4 4-4" />
            </svg>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "var(--color-text-tertiary)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              scroll
            </span>
          </motion.div>
        </div>

        {/* Metadata grid — structural detail, large screens only */}
        <div
          style={{
            position: "absolute",
            bottom: "clamp(2.5rem, 6vw, 5rem)",
            right: "1.25rem",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1.5rem 2.5rem",
          }}
          className="hidden lg:grid"
          aria-hidden="true"
        >
          {[
            { label: "location", value: "Pakistan" },
            { label: "focus", value: "Backend · APIs" },
          ].map(({ label, value }) => (
            <div key={label}>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--color-text-tertiary)",
                  marginBottom: "0.25rem",
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--color-text-secondary)",
                }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          Selected Work
          ───────────────────────────────────────── */}
      <section
        aria-label="Featured projects"
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.25rem clamp(4rem, 8vw, 7rem)",
        }}
      >
        {/* Section header */}
        <RevealOnScroll>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "1rem",
              borderTop: "1px solid var(--color-border)",
              paddingTop: "2rem",
              marginBottom: "2.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-mono)",
                color: "var(--color-text-tertiary)",
                letterSpacing: "0.06em",
              }}
              aria-hidden="true"
            >
              02
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-headline)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--color-text-primary)",
                margin: 0,
              }}
            >
              Selected Work
            </h2>
          </div>
        </RevealOnScroll>

        {featuredProjects.length === 0 ? (
          <RevealOnScroll>
            <p
              style={{
                color: "var(--color-text-secondary)",
                fontSize: "var(--text-body)",
              }}
            >
              Projects coming soon.
            </p>
          </RevealOnScroll>
        ) : (
          <FeaturedLayout primary={primary} rest={rest} reduce={reduce} />
        )}

        {/* More work link */}
        <RevealOnScroll delay={0.1}>
          <div
            style={{
              borderTop: "1px solid var(--color-border)",
              paddingTop: "1.5rem",
              marginTop: "2rem",
            }}
          >
            <motion.div
              whileHover={reduce ? {} : { x: 2 }}
              transition={{ duration: 0.15 }}
              style={{ display: "inline-flex" }}
            >
              <Link
                href="/projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  letterSpacing: "-0.01em",
                  color: "var(--color-text-secondary)",
                  textDecoration: "none",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--color-text-primary)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--color-text-secondary)")
                }
              >
                All projects
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </RevealOnScroll>
      </section>

      {/* ─────────────────────────────────────────
          Bio strip
          ───────────────────────────────────────── */}
      <section
        aria-label="About"
        style={{
          borderTop: "1px solid var(--color-border)",
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5rem) 1.25rem",
        }}
      >
        <RevealOnScroll>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-mono)",
                color: "var(--color-text-tertiary)",
                letterSpacing: "0.06em",
              }}
              aria-hidden="true"
            >
              03
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.125rem",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "var(--color-text-secondary)",
                margin: 0,
              }}
            >
              About
            </h2>
          </div>
          <p
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.75,
              color: "var(--color-text-secondary)",
              maxWidth: "58ch",
            }}
          >
            I care about correctness, performance, and code that communicates its
            intent. I build backends that scale without apology and interfaces
            that respect the engineer who reads the source.
          </p>
        </RevealOnScroll>
      </section>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// Featured layout — asymmetric
// ─────────────────────────────────────────────────────────────

function FeaturedLayout({
  primary,
  rest,
  reduce,
}: {
  primary: ProjectListItem | undefined;
  rest: ProjectListItem[];
  reduce: boolean;
}) {
  return (
    <div
      style={{ display: "grid", gap: "1.25rem" }}
      className={rest.length > 0 ? "lg:grid-cols-[1fr_minmax(0,42%)]" : ""}
    >
      {/* Primary featured */}
      {primary && (
        <RevealOnScroll delay={0.05}>
          <motion.div
            whileHover={reduce ? {} : { y: -4 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          >
            <Link
              href={`/projects/${primary.slug}`}
              style={{ textDecoration: "none", display: "block" }}
              aria-label={`View project: ${primary.title}`}
              className="group"
            >
              <article
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                  background: "var(--color-surface-raised)",
                  padding: "clamp(1.5rem, 4vw, 2.5rem)",
                  transition: "box-shadow 220ms ease, border-color 220ms ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 8px 24px oklch(0.16 0.010 145 / 0.08), 0 2px 6px oklch(0.16 0.010 145 / 0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--color-border-strong)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--color-border)";
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-mono)",
                    color:
                      primary.status === "in-progress"
                        ? "var(--color-accent)"
                        : "var(--color-text-tertiary)",
                    marginBottom: "1.25rem",
                    letterSpacing: "0.01em",
                  }}
                >
                  {primary.status === "in-progress"
                    ? "// in-progress"
                    : "// completed"}
                </p>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.1,
                    color: "var(--color-text-primary)",
                    marginBottom: "1rem",
                  }}
                >
                  {primary.title}
                </h3>

                <p
                  style={{
                    fontSize: "var(--text-body)",
                    lineHeight: 1.7,
                    color: "var(--color-text-secondary)",
                    maxWidth: "52ch",
                    marginBottom: "1.5rem",
                  }}
                >
                  {primary.short_description}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.375rem",
                    }}
                  >
                    {primary.tech_stack.slice(0, 5).map((tech) => (
                      <TechBadge key={tech} tech={tech} />
                    ))}
                  </div>
                  <span
                    style={{
                      color: "var(--color-text-secondary)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.375rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      transition: "color 150ms ease",
                    }}
                    className="group-hover:text-text-primary"
                  >
                    View project
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M2 7h10M8 3l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </article>
            </Link>
          </motion.div>
        </RevealOnScroll>
      )}

      {/* Secondary featured */}
      {rest.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {rest.map((project, i) => (
            <RevealOnScroll key={project.id} delay={0.1 + i * 0.08}>
              <motion.div
                whileHover={reduce ? {} : { y: -4 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  style={{ textDecoration: "none", display: "block" }}
                  aria-label={`View project: ${project.title}`}
                  className="group"
                >
                  <article
                    style={{
                      border: "1px solid var(--color-border)",
                      borderRadius: "4px",
                      background: "var(--color-surface-raised)",
                      padding: "1.5rem",
                      transition: "box-shadow 220ms ease, border-color 220ms ease",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow =
                        "0 8px 24px oklch(0.16 0.010 145 / 0.08), 0 2px 6px oklch(0.16 0.010 145 / 0.05)";
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--color-border-strong)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--color-border)";
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--text-mono)",
                        color:
                          project.status === "in-progress"
                            ? "var(--color-accent)"
                            : "var(--color-text-tertiary)",
                        letterSpacing: "0.01em",
                      }}
                    >
                      {project.status === "in-progress"
                        ? "// in-progress"
                        : "// completed"}
                    </p>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.125rem",
                        fontWeight: 600,
                        letterSpacing: "-0.015em",
                        color: "var(--color-text-primary)",
                        margin: 0,
                      }}
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.875rem",
                        lineHeight: 1.6,
                        color: "var(--color-text-secondary)",
                        margin: 0,
                      }}
                    >
                      {project.short_description}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.35rem",
                      }}
                    >
                      {project.tech_stack.slice(0, 3).map((tech) => (
                        <TechBadge key={tech} tech={tech} />
                      ))}
                    </div>
                  </article>
                </Link>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      )}
    </div>
  );
}
