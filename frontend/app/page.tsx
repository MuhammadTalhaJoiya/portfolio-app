import type { Metadata } from "next";
import { getProjects } from "@/lib/api";
import HomeHero from "@/components/HomeHero";
import type { ProjectListItem } from "@/lib/api";

// ─────────────────────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Muhammad Talha — Software Engineer",
  description:
    "Full-stack engineer focused on backend architecture, data pipelines, and software that communicates its intent.",
};

// ─────────────────────────────────────────────────────────────
// Server component — fetches data, passes to client hero
// ─────────────────────────────────────────────────────────────

export default async function HomePage() {
  let featuredProjects: ProjectListItem[] = [];

  try {
    const data = await getProjects({ page_size: 20 });
    featuredProjects = data.items.filter((p) => p.featured);
  } catch {
    // Fail gracefully — hero still renders without projects
    featuredProjects = [];
  }

  return (
    <main>
      <HomeHero featuredProjects={featuredProjects} />
    </main>
  );
}
