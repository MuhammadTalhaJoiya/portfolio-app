"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
] as const;

export default function NavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        background: "oklch(0.97 0.007 145 / 0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <nav
        className="mx-auto flex items-center justify-between px-5 sm:px-8"
        style={{ maxWidth: "72rem", height: "3.5rem" }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Home"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--color-text-primary)",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          {/* Monospace bracket accent */}
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.8125rem",
              color: "var(--color-accent)",
              fontWeight: 400,
            }}
            aria-hidden="true"
          >
            {"<"}
          </span>
          MT
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.8125rem",
              color: "var(--color-accent)",
              fontWeight: 400,
            }}
            aria-hidden="true"
          >
            {"/>"}
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul
          className="hidden sm:flex items-center gap-7 list-none"
          role="list"
        >
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="nav-link"
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col justify-center items-center gap-1 p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--color-text-primary)",
          }}
        >
          <span
            style={{
              display: "block",
              width: "20px",
              height: "1.5px",
              background: "currentColor",
              transition: "transform 180ms ease, opacity 180ms ease",
              transform: mobileOpen ? "translateY(4px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "20px",
              height: "1.5px",
              background: "currentColor",
              transition: "opacity 180ms ease",
              opacity: mobileOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              width: "20px",
              height: "1.5px",
              background: "currentColor",
              transition: "transform 180ms ease, opacity 180ms ease",
              transform: mobileOpen ? "translateY(-4px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="sm:hidden"
          style={{
            background: "oklch(0.97 0.007 145 / 0.97)",
            borderTop: "1px solid var(--color-border)",
            padding: "1rem 1.25rem 1.5rem",
          }}
        >
          <ul className="list-none flex flex-col gap-4">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className="nav-link"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontSize: "1rem",
                      display: "block",
                      padding: "0.25rem 0",
                    }}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
