"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TechBadgeProps {
  tech: string;
  active?: boolean;
  className?: string;
}

export default function TechBadge({
  tech,
  active = false,
  className = "",
}: TechBadgeProps) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyle: React.CSSProperties = {
    display: "inline-block",
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-label)",
    fontWeight: 400,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    lineHeight: 1.4,
    padding: "0.2em 0.55em",
    borderRadius: "3px",
    border: active
      ? "1px solid var(--color-accent-border)"
      : "1px solid var(--color-border)",
    background: active ? "var(--color-accent-dim)" : "var(--color-surface-raised)",
    color: active ? "var(--color-accent)" : "var(--color-text-secondary)",
    whiteSpace: "nowrap",
  };

  return (
    <motion.span
      className={className}
      style={baseStyle}
      whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
      transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
    >
      {tech}
    </motion.span>
  );
}
