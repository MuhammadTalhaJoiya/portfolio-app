"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Screenshot } from "@/lib/api";

interface ScreenshotCarouselProps {
  screenshots: Screenshot[];
  projectTitle: string;
}

export default function ScreenshotCarousel({
  screenshots,
  projectTitle,
}: ScreenshotCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 = prev, 1 = next
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const sorted = [...screenshots].sort((a, b) => a.order - b.order);
  const count = sorted.length;

  const goTo = useCallback(
    (index: number, dir = 0) => {
      const clamped = ((index % count) + count) % count;
      setDirection(dir);
      setCurrent(clamped);
    },
    [count]
  );

  const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);

  // Keyboard navigation
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    };
    el.addEventListener("keydown", handleKey);
    return () => el.removeEventListener("keydown", handleKey);
  }, [prev, next]);

  if (screenshots.length === 0) return null;

  const active = sorted[current];

  const variants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir * 60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir * -60,
      opacity: 0,
    }),
  };

  return (
    <div
      ref={containerRef}
      className="w-full"
      tabIndex={0}
      role="region"
      aria-label={`Screenshots for ${projectTitle}`}
      aria-roledescription="carousel"
      style={{ outline: "none" }}
    >
      {/* Main image area */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: "var(--color-surface-inset)",
          border: "1px solid var(--color-border)",
          borderRadius: "4px",
          aspectRatio: "16 / 9",
        }}
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={active.url}
              alt={active.caption ?? `${projectTitle} screenshot ${current + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-contain"
              priority={current === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption */}
      {active.caption && (
        <p
          style={{
            marginTop: "0.75rem",
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-mono)",
            color: "var(--color-text-secondary)",
            textAlign: "center",
            letterSpacing: "0.02em",
          }}
        >
          {active.caption}
        </p>
      )}

      {/* Controls */}
      {count > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "1rem",
          }}
          role="group"
          aria-label="Carousel controls"
        >
          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Previous screenshot"
            style={{
              width: "2.25rem",
              height: "2.25rem",
              border: "1px solid var(--color-border)",
              borderRadius: "4px",
              background: "var(--color-surface-raised)",
              color: "var(--color-text-secondary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "color 150ms ease, border-color 150ms ease",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-primary)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border-strong)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-secondary)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 2L4 7l5 5" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            role="tablist"
            aria-label="Screenshots"
          >
            {sorted.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Screenshot ${i + 1} of ${count}`}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                style={{
                  width: i === current ? "1.5rem" : "0.375rem",
                  height: "0.375rem",
                  borderRadius: "2px",
                  border: "none",
                  cursor: "pointer",
                  background: i === current ? "var(--color-accent)" : "var(--color-border-strong)",
                  padding: 0,
                  transition: shouldReduceMotion
                    ? "none"
                    : "width 220ms ease, background 220ms ease",
                }}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next screenshot"
            style={{
              width: "2.25rem",
              height: "2.25rem",
              border: "1px solid var(--color-border)",
              borderRadius: "4px",
              background: "var(--color-surface-raised)",
              color: "var(--color-text-secondary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "color 150ms ease, border-color 150ms ease",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-primary)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border-strong)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-secondary)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 2l5 5-5 5" />
            </svg>
          </button>
        </div>
      )}

      <p className="sr-only">
        Image {current + 1} of {count}
      </p>
    </div>
  );
}
