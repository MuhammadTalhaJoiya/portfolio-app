import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/api";
import type { Project } from "@/lib/api";
import TechBadge from "@/components/TechBadge";
import ScreenshotCarousel from "@/components/ScreenshotCarousel";
import MarkdownContent from "@/components/MarkdownContent";
import RevealOnScroll from "@/components/RevealOnScroll";
import BackLink from "@/components/BackLink";
import ExternalLink from "@/components/ExternalLink";

// ─────────────────────────────────────────────────────────────
// Dynamic metadata
// ─────────────────────────────────────────────────────────────

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const project = await getProject(params.slug);
    return {
      title: project.title,
      description: project.short_description,
    };
  } catch {
    return { title: "Project not found" };
  }
}

// ─────────────────────────────────────────────────────────────
// Status display
// ─────────────────────────────────────────────────────────────

const STATUS_MONO: Record<string, string> = {
  "in-progress": "// in-progress",
  completed: "// completed",
  archived: "// archived",
};

// ─────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────

export default async function ProjectDetailPage({ params }: PageProps) {
  let project: Project;

  try {
    project = await getProject(params.slug);
  } catch {
    notFound();
  }

  const {
    title,
    short_description,
    description,
    tech_stack,
    status,
    github_url,
    live_url,
    screenshots,
  } = project;

  return (
    <main
      style={{
        maxWidth: "72rem",
        margin: "0 auto",
        padding: "clamp(2rem, 4vw, 3.5rem) 1.25rem clamp(4rem, 8vw, 6rem)",
      }}
    >
      {/* Back link */}
      <BackLink />

      {/* Two-column on large screens */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          alignItems: "start",
          marginTop: "2rem",
        }}
        className="lg:grid-cols-[1fr_18rem]"
      >
        {/* ── Left column ── */}
        <div style={{ minWidth: 0 }}>
          {/* Project header */}
          <header style={{ marginBottom: "2.5rem" }}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-mono)",
                color:
                  status === "in-progress"
                    ? "var(--color-accent)"
                    : "var(--color-text-tertiary)",
                margin: "0 0 1.25rem",
                letterSpacing: "0.01em",
              }}
            >
              {STATUS_MONO[status] ?? `// ${status}`}
            </p>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                color: "var(--color-text-primary)",
                margin: "0 0 1.25rem",
              }}
            >
              {title}
            </h1>

            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.65,
                color: "var(--color-text-secondary)",
                maxWidth: "56ch",
                margin: 0,
              }}
            >
              {short_description}
            </p>
          </header>

          {/* Screenshots */}
          {screenshots.length > 0 && (
            <RevealOnScroll>
              <div style={{ marginBottom: "3rem" }}>
                <ScreenshotCarousel
                  screenshots={screenshots}
                  projectTitle={title}
                />
              </div>
            </RevealOnScroll>
          )}

          {/* Description (Markdown) */}
          {description && (
            <RevealOnScroll delay={0.05}>
              <section aria-label="Project description">
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-mono)",
                    letterSpacing: "0.05em",
                    color: "var(--color-text-tertiary)",
                    margin: "0 0 1.25rem",
                  }}
                >
                  // overview
                </p>
                <MarkdownContent content={description} />
              </section>
            </RevealOnScroll>
          )}
        </div>

        {/* ── Right sidebar ── */}
        <RevealOnScroll delay={0.1}>
          <aside
            style={{
              borderTop: "1px solid var(--color-border)",
              paddingTop: "1.75rem",
            }}
            aria-label="Project details"
          >
            <dl style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {/* Technologies */}
              {tech_stack.length > 0 && (
                <div>
                  <dt
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-mono)",
                      letterSpacing: "0.05em",
                      color: "var(--color-text-tertiary)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    // technologies
                  </dt>
                  <dd style={{ margin: 0 }}>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}
                    >
                      {tech_stack.map((tech) => (
                        <TechBadge key={tech} tech={tech} />
                      ))}
                    </div>
                  </dd>
                </div>
              )}

              {/* Links */}
              {(github_url || live_url) && (
                <div>
                  <dt
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-mono)",
                      letterSpacing: "0.05em",
                      color: "var(--color-text-tertiary)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    // links
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.625rem",
                    }}
                  >
                    {github_url && (
                      <ExternalLink href={github_url} label="GitHub">
                        <GitHubIcon />
                      </ExternalLink>
                    )}
                    {live_url && (
                      <ExternalLink href={live_url} label="Live site">
                        <ExternalLinkIcon />
                      </ExternalLink>
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </RevealOnScroll>
      </div>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// Inline SVG icons
// ─────────────────────────────────────────────────────────────

function GitHubIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      style={{ color: "var(--color-text-secondary)", flexShrink: 0 }}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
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
      style={{ color: "var(--color-text-secondary)", flexShrink: 0 }}
    >
      <path d="M6 2H2v10h10V8M8 2h4v4M12 2l-7 7" />
    </svg>
  );
}
