// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export type ProjectStatus = "in-progress" | "completed" | "archived";

export interface Screenshot {
  id: string;
  url: string;
  caption: string | null;
  order: number;
}

export interface ProjectListItem {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  tech_stack: string[];
  status: ProjectStatus;
  featured: boolean;
  created_at: string;
}

export interface Project extends ProjectListItem {
  description: string;
  github_url: string | null;
  live_url: string | null;
  screenshots: Screenshot[];
}

export interface PaginatedProjects {
  items: ProjectListItem[];
  total: number;
  page: number;
  page_size: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Base URL — switches between SSR and browser
// ─────────────────────────────────────────────────────────────────────────────

const baseUrl = (): string => {
  if (typeof window === "undefined") {
    return process.env.API_URL ?? "http://localhost:8000";
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
};

// ─────────────────────────────────────────────────────────────────────────────
// Internal fetch helper
// ─────────────────────────────────────────────────────────────────────────────

async function apiFetch<T>(path: string): Promise<T> {
  const url = `${baseUrl()}${path}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText} — ${url}`);
  }
  return res.json() as Promise<T>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API functions
// ─────────────────────────────────────────────────────────────────────────────

export interface GetProjectsParams {
  page?: number;
  page_size?: number;
  status?: ProjectStatus;
  tech?: string;
  sort?: string;
}

export async function getProjects(
  params?: GetProjectsParams
): Promise<PaginatedProjects> {
  const qs = new URLSearchParams();
  if (params?.page !== undefined) qs.set("page", String(params.page));
  if (params?.page_size !== undefined)
    qs.set("page_size", String(params.page_size));
  if (params?.status) qs.set("status", params.status);
  if (params?.tech) qs.set("tech", params.tech);
  if (params?.sort) qs.set("sort", params.sort);

  const query = qs.toString() ? `?${qs.toString()}` : "";
  return apiFetch<PaginatedProjects>(`/api/projects${query}`);
}

export async function getProject(slug: string): Promise<Project> {
  return apiFetch<Project>(`/api/projects/${slug}`);
}

export async function getTechStack(): Promise<string[]> {
  return apiFetch<string[]>("/api/tech-stack");
}
