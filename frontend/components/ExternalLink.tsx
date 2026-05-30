"use client";

interface ExternalLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

export default function ExternalLink({ href, label, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        fontSize: "0.875rem",
        fontFamily: "var(--font-body)",
        fontWeight: 500,
        color: "var(--color-text-secondary)",
        textDecoration: "none",
        transition: "color 150ms ease",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.color = "var(--color-text-primary)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.color = "var(--color-text-secondary)")
      }
      className="group"
    >
      {children}
      <span
        style={{
          borderBottom: "1px solid var(--color-border)",
          paddingBottom: "1px",
          transition: "border-color 150ms ease",
        }}
        className="group-hover:border-border-strong"
      >
        {label}
      </span>
      <svg
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ opacity: 0.5 }}
        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M2 9L9 2M5 2h4v4" />
      </svg>
    </a>
  );
}
