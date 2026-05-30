"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectStatus } from "@/lib/api";

interface ProjectFiltersProps {
  techStack: string[];
  currentStatus: ProjectStatus | undefined;
  currentTech: string | undefined;
  currentSort: string;
}

const STATUSES: { value: ProjectStatus; label: string }[] = [
  { value: "in-progress", label: "in-progress" },
  { value: "completed", label: "completed" },
  { value: "archived", label: "archived" },
];

const SORT_OPTIONS = [
  { value: "created_at:desc", label: "Newest" },
  { value: "created_at:asc", label: "Oldest" },
  { value: "title:asc", label: "A–Z" },
];

export default function ProjectFilters({
  techStack,
  currentStatus,
  currentTech,
  currentSort,
}: ProjectFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const updateParam = useCallback(
    (key: string, value: string | undefined) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page");
      router.push(`/projects?${params.toString()}`);
    },
    [router, searchParams]
  );

  const hasFilters = !!(currentStatus || currentTech);

  return (
    <div
      style={{
        marginBottom: "2.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      {/* Status row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-mono)",
            color: "var(--color-text-tertiary)",
            marginRight: "0.25rem",
            flexShrink: 0,
            letterSpacing: "0.03em",
          }}
        >
          status:
        </span>
        <FilterChip
          label="all"
          active={!currentStatus}
          onClick={() => updateParam("status", undefined)}
          shouldReduceMotion={!!shouldReduceMotion}
        />
        {STATUSES.map(({ value, label }) => (
          <FilterChip
            key={value}
            label={label}
            active={currentStatus === value}
            onClick={() =>
              updateParam("status", currentStatus === value ? undefined : value)
            }
            shouldReduceMotion={!!shouldReduceMotion}
          />
        ))}
      </div>

      {/* Tech row */}
      {techStack.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-text-tertiary)",
              marginRight: "0.25rem",
              flexShrink: 0,
              letterSpacing: "0.03em",
            }}
          >
            tech:
          </span>
          <FilterChip
            label="all"
            active={!currentTech}
            onClick={() => updateParam("tech", undefined)}
            shouldReduceMotion={!!shouldReduceMotion}
          />
          {techStack.map((tech) => (
            <FilterChip
              key={tech}
              label={tech}
              active={currentTech === tech}
              onClick={() =>
                updateParam("tech", currentTech === tech ? undefined : tech)
              }
              shouldReduceMotion={!!shouldReduceMotion}
            />
          ))}
        </div>
      )}

      {/* Sort + clear */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          borderBottom: "1px solid var(--color-border)",
          paddingBottom: "1.25rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <label
            htmlFor="sort-select"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-text-tertiary)",
              letterSpacing: "0.03em",
            }}
          >
            sort:
          </label>
          <select
            id="sort-select"
            value={currentSort}
            onChange={(e) => updateParam("sort", e.target.value)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-text-primary)",
              background: "var(--color-surface-raised)",
              border: "1px solid var(--color-border)",
              borderRadius: "3px",
              padding: "0.2rem 0.5rem",
              cursor: "pointer",
              outline: "none",
            }}
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <button
            onClick={() => router.push("/projects")}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-text-secondary)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              textDecoration: "underline",
              textUnderlineOffset: "2px",
              letterSpacing: "0.02em",
            }}
          >
            clear
          </button>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Filter chip — monospace, framer-motion hover
// ─────────────────────────────────────────────────────────────

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  shouldReduceMotion: boolean;
}

function FilterChip({ label, active, onClick, shouldReduceMotion }: FilterChipProps) {
  return (
    <motion.button
      onClick={onClick}
      aria-pressed={active}
      whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
      transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-mono)",
        letterSpacing: "0.03em",
        textTransform: "lowercase",
        padding: "0.2em 0.6em",
        borderRadius: "3px",
        border: active
          ? "1px solid var(--color-accent-border)"
          : "1px solid var(--color-border)",
        background: active ? "var(--color-accent-dim)" : "var(--color-surface)",
        color: active ? "var(--color-accent)" : "var(--color-text-secondary)",
        cursor: "pointer",
        transition: "border-color 150ms ease, background 150ms ease, color 150ms ease",
      }}
    >
      {label}
    </motion.button>
  );
}
