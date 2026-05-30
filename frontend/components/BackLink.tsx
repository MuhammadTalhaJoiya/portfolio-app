"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export default function BackLink() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <nav aria-label="Breadcrumb">
      <motion.div
        whileHover={shouldReduceMotion ? {} : { x: -3 }}
        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
        style={{ display: "inline-flex" }}
      >
        <Link
          href="/projects"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.375rem",
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-mono)",
            color: "var(--color-text-secondary)",
            textDecoration: "none",
            letterSpacing: "0.02em",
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
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 2L4 6l4 4" />
          </svg>
          all projects
        </Link>
      </motion.div>
    </nav>
  );
}
