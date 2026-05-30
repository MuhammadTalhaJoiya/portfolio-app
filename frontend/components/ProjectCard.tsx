"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectListItem, ProjectStatus } from "@/lib/api";
import TechBadge from "./TechBadge";

const STATUS_LABEL: Record<ProjectStatus, string> = {
  "in-progress": "// in-progress",
  completed: "// completed",
  archived: "// archived",
};

const STATUS_COLOR: Record<ProjectStatus, string> = {
  "in-progress": "var(--color-accent)",
  completed: "var(--color-text-tertiary)",
  archived: "var(--color-text-tertiary)",
};

interface ProjectCardProps {
  project: ProjectListItem;
  variant?: "default" | "compact" | "featured";
  delay?: number;
}

export default function ProjectCard({
  project,
  variant = "default",
  delay = 0,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isFeatured = variant === "featured";
  const isCompact = variant === "compact";

  return (
    <motion.div
      whileHover={shouldReduceMotion ? {} : { y: -4 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      style={{ height: "100%" }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group block h-full"
        aria-label={`View project: ${project.title}`}
        style={{ textDecoration: "none" }}
      >
        <article
          className="h-full relative"
          style={{
            border: "1px solid var(--color-border)",
            borderRadius: "4px",
            background: "var(--color-surface-raised)",
            padding: isFeatured ? "2rem" : isCompact ? "1.25rem" : "1.75rem",
            transition: "box-shadow 220ms ease, border-color 220ms ease",
            boxShadow: "var(--tw-shadow, 0 1px 4px oklch(0.16 0.010 145 / 0.06))",
            display: "flex",
            flexDirection: "column",
            gap: isCompact ? "0.75rem" : "1rem",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 8px 24px oklch(0.16 0.010 145 / 0.08), 0 2px 6px oklch(0.16 0.010 145 / 0.05)";
            (e.currentTarget as HTMLElement).style.borderColor =
              "var(--color-border-strong)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 1px 4px oklch(0.16 0.010 145 / 0.06)";
            (e.currentTarget as HTMLElement).style.borderColor =
              "var(--color-border)";
          }}
        >
          {/* Status row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-mono)",
                color: STATUS_COLOR[project.status],
                letterSpacing: "0.01em",
              }}
            >
              {STATUS_LABEL[project.status]}
            </span>
            {project.featured && (
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  border: "1px solid var(--color-accent-border)",
                  borderRadius: "2px",
                  padding: "0.1em 0.4em",
                  background: "var(--color-accent-dim)",
                }}
              >
                featured
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isFeatured
                ? "clamp(1.25rem, 2.5vw, 1.625rem)"
                : isCompact
                ? "1.0625rem"
                : "1.125rem",
              fontWeight: isFeatured ? 700 : 500,
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {project.title}
          </h3>

          {/* Short description */}
          <p
            style={{
              fontSize: isCompact ? "0.875rem" : "var(--text-body)",
              lineHeight: 1.6,
              color: "var(--color-text-secondary)",
              margin: 0,
              flexGrow: 1,
            }}
          >
            {project.short_description}
          </p>

          {/* Tech stack */}
          {project.tech_stack.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.375rem",
                marginTop: "auto",
                paddingTop: "0.25rem",
              }}
            >
              {project.tech_stack.slice(0, isCompact ? 3 : 5).map((tech) => (
                <TechBadge key={tech} tech={tech} />
              ))}
              {isCompact && project.tech_stack.length > 3 && (
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-label)",
                    color: "var(--color-text-tertiary)",
                    alignSelf: "center",
                    letterSpacing: "0.04em",
                  }}
                >
                  +{project.tech_stack.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Arrow — appears on hover */}
          <span
            aria-hidden="true"
            className="absolute opacity-0 group-hover:opacity-100"
            style={{
              bottom: isFeatured ? "2rem" : isCompact ? "1.25rem" : "1.75rem",
              right: isFeatured ? "2rem" : isCompact ? "1.25rem" : "1.75rem",
              color: "var(--color-text-secondary)",
              transition: "opacity 180ms ease, transform 180ms ease",
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 7.5h11M9 3l4.5 4.5L9 12" />
            </svg>
          </span>
        </article>
      </Link>
    </motion.div>
  );
}
