import type { Metadata } from "next";
import { Suspense } from "react";
import { getProjects, getTechStack } from "@/lib/api";
import type { ProjectStatus, ProjectListItem } from "@/lib/api";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilters from "@/components/ProjectFilters";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Work",
  description:
    "All projects — filter by technology or status.",
};

interface ProjectsPageProps {
  searchParams: {
    status?: string;
    tech?: string;
    sort?: string;
    page?: string;
  };
}

const VALID_STATUSES: ProjectStatus[] = ["in-progress", "completed", "archived"];

function isValidStatus(s: string): s is ProjectStatus {
  return VALID_STATUSES.includes(s as ProjectStatus);
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const statusParam =
    searchParams.status && isValidStatus(searchParams.status)
      ? searchParams.status
      : undefined;
  const techParam = searchParams.tech ?? undefined;
  const sortParam = searchParams.sort ?? "created_at:desc";
  const page = searchParams.page ? Math.max(1, parseInt(searchParams.page, 10)) : 1;

  const [projectsData, techStack] = await Promise.all([
    getProjects({
      status: statusParam,
      tech: techParam,
      sort: sortParam,
      page,
      page_size: 12,
    }).catch(() => ({ items: [], total: 0, page: 1, page_size: 12 })),
    getTechStack().catch(() => [] as string[]),
  ]);

  const { items, total } = projectsData;

  return (
    <main
      style={{
        maxWidth: "72rem",
        margin: "0 auto",
        padding: "clamp(2.5rem, 5vw, 4rem) 1.25rem clamp(4rem, 8vw, 6rem)",
      }}
    >
      {/* Page header */}
      <div
        style={{
          borderBottom: "1px solid var(--color-border)",
          paddingBottom: "2rem",
          marginBottom: "2rem",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-headline)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: "var(--color-text-primary)",
              margin: "0 0 0.5rem",
            }}
          >
            Work
          </h1>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-text-tertiary)",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            {total} project{total !== 1 ? "s" : ""}
            {statusParam ? ` · ${statusParam}` : ""}
            {techParam ? ` · ${techParam}` : ""}
          </p>
        </div>
      </div>

      {/* Filters */}
      <Suspense fallback={<div style={{ height: "5rem" }} />}>
        <ProjectFilters
          techStack={techStack}
          currentStatus={statusParam}
          currentTech={techParam}
          currentSort={sortParam}
        />
      </Suspense>

      {/* Results */}
      {items.length === 0 ? (
        <EmptyState hasFilters={!!(statusParam || techParam)} />
      ) : (
        <ProjectGrid items={items} />
      )}
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// Project grid — intentionally NOT a uniform grid
// First card spans full width, rest fill a 2-col grid
// ─────────────────────────────────────────────────────────────

function ProjectGrid({ items }: { items: ProjectListItem[] }) {
  const [first, ...rest] = items;

  return (
    <div role="list" aria-label="Projects">
      {/* First project — full width, featured treatment */}
      {first && (
        <RevealOnScroll delay={0}>
          <div role="listitem" style={{ marginBottom: "1.25rem" }}>
            <ProjectCard project={first} variant="featured" />
          </div>
        </RevealOnScroll>
      )}

      {/* Rest — 2 col grid on wider screens */}
      {rest.length > 0 && (
        <div
          role="list"
          aria-label="More projects"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 22rem), 1fr))",
            gap: "1.25rem",
          }}
        >
          {rest.map((project, i) => (
            <RevealOnScroll key={project.id} delay={0.05 + i * 0.06}>
              <div role="listitem" style={{ height: "100%" }}>
                <ProjectCard
                  project={project}
                  variant={i % 3 === 2 ? "default" : "compact"}
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Empty state — distinctive, not generic
// ─────────────────────────────────────────────────────────────

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <RevealOnScroll>
      <div
        style={{
          padding: "4rem 0 6rem",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-mono)",
            color: "var(--color-text-tertiary)",
            letterSpacing: "0.04em",
            marginBottom: "1.25rem",
          }}
        >
          {hasFilters ? "// 0 results" : "// empty"}
        </p>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.25rem",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: "var(--color-text-primary)",
            margin: "0 0 0.625rem",
          }}
        >
          {hasFilters ? "No projects match those filters." : "No projects yet."}
        </p>
        <p
          style={{
            fontSize: "var(--text-body)",
            color: "var(--color-text-secondary)",
            margin: "0 0 1.5rem",
          }}
        >
          {hasFilters
            ? "Try adjusting or clearing your filters."
            : "Check back soon."}
        </p>
        {hasFilters && (
          <a
            href="/projects"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-mono)",
              color: "var(--color-accent)",
              textDecoration: "none",
              letterSpacing: "0.03em",
              borderBottom: "1px solid var(--color-accent-border)",
              paddingBottom: "1px",
            }}
          >
            clear filters
          </a>
        )}
      </div>
    </RevealOnScroll>
  );
}
