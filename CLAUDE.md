# Portfolio App — Claude Code Guide

## What this project is

A personal portfolio web app. Public side: landing, project list, project detail. Admin side: CRUD for projects + screenshot management. Single-user, no auth required. Production-deployable to Railway/Render/VPS.

See `PRODUCT.md` for brand/audience/design principles. See `DESIGN.md` for the visual system. See `PLAN.md` for the full build plan.

## Tech stack

| Layer | Technology |
|---|---|
| Backend | FastAPI (Python 3.11+), SQLAlchemy 2.0 async, Alembic, Pydantic v2 |
| Frontend | Next.js 14+ App Router, TypeScript strict, Tailwind CSS |
| Database | PostgreSQL (asyncpg driver) |
| File storage | Abstracted — `LocalStorageBackend` now, S3/Cloudinary later |
| Testing | pytest + pytest-asyncio + httpx |
| Linting | Ruff (Python), ESLint + Prettier (TS) |

## Project structure

```
portfolio-app/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app, middleware, router mounts
│   │   ├── config.py        # pydantic-settings Settings singleton
│   │   ├── database.py      # async engine, session factory, get_db
│   │   ├── models/          # SQLAlchemy mapped models (Project, Screenshot)
│   │   ├── schemas/         # Pydantic v2 request/response schemas
│   │   ├── routers/         # public.py + admin.py
│   │   ├── services/        # project_service.py, screenshot_service.py
│   │   └── storage/         # base.py (ABC), local.py
│   ├── alembic/             # migrations
│   ├── tests/               # conftest.py + test_*.py
│   ├── scripts/seed.py
│   ├── requirements.txt
│   └── pyproject.toml       # ruff + pytest config
├── frontend/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # shared UI components
│   ├── lib/api.ts           # ONLY place that makes HTTP calls
│   └── ...
├── .claude/
│   └── agents/
│       └── frontend-designer.md   # subagent that owns all frontend work
├── PRODUCT.md               # brand, audience, design principles
├── DESIGN.md                # visual system seed (The Considered Page)
├── PLAN.md                  # build plan, stages, gotchas
└── docker-compose.yml
```

## Critical rules

### Frontend work
**All frontend code goes through the `frontend-designer` subagent.** Do not write JSX/TSX/CSS in the main agent context. Invoke `@frontend-designer` with a detailed brief for any page, component, or styling work.

### Backend async rules
- Always `selectinload()` relationships in the query — never lazy-load in async context
- `expire_on_commit=False` on the session factory (set in `database.py`)
- Use `flush()` in service methods to get DB-generated IDs; `commit()` belongs in the route layer or `get_db` handler
- Never instantiate `Settings` more than once — import the module-level `settings` singleton

### Docker networking
- Browser fetches → `NEXT_PUBLIC_API_URL=http://localhost:8000`
- Next.js Server Component / SSR fetches → `API_URL=http://backend:8000` (Docker internal)
- `lib/api.ts` selects between them: `typeof window === 'undefined' ? process.env.API_URL : process.env.NEXT_PUBLIC_API_URL`

## API endpoints

**Public** (`/api/*`):
- `GET /api/projects` — paginated, filterable (`?status=`, `?tech=`), sortable (`?sort=created_at:desc`)
- `GET /api/projects/{slug}` — full project with screenshots
- `GET /api/tech-stack` — unique tech values across all projects
- `GET /healthz` — health check

**Admin** (`/api/admin/*`, no auth now, ready for auth layer later):
- `POST/PUT/DELETE /api/admin/projects`
- `POST /api/admin/projects/{id}/screenshots` — multipart, jpg/png/webp, max 5MB
- `DELETE /api/admin/screenshots/{id}`
- `PUT /api/admin/projects/{id}/screenshots/reorder`

## Common make targets

```bash
make dev      # docker compose up --build
make migrate  # alembic upgrade head
make seed     # insert 3 sample projects
make test     # pytest tests/ -v
make lint     # ruff + eslint
```

## Design system

The design is seeded in `DESIGN.md`. North star: **"The Considered Page"** — confidence through precision, not volume.

- Register: **brand** (public pages) / **product** (admin pages)
- Color: one restrained OKLCH accent (≤10% of any screen), tinted neutrals
- Type: serif display + sans body (specific fonts resolved during Stage 4)
- Motion: state changes only (`prefers-reduced-motion` honored)
- WCAG 2.1 AA throughout

The `impeccable` design skill is installed at `.agents/skills/impeccable/` (symlinked at `.claude/skills/impeccable/`). The `frontend-designer` subagent uses it for all design decisions.

## Known gotchas

- Alembic + PostgreSQL enum: verify generated migration creates the `project_status` type; add `op.execute("CREATE TYPE ...")` manually if `create_type=False` appears
- `react-markdown` v9 is ESM-only: needs `transpilePackages` in `next.config.mjs` and `"use client"` on `MarkdownContent.tsx`
- `@hello-pangea/dnd` is DOM-only: `ScreenshotManager.tsx` must be `"use client"`
- `asyncio_mode = "auto"` must be in `pyproject.toml` or async tests silently pass without executing
- **Next.js 14 does NOT support `next.config.ts`** — config must be `next.config.mjs` (the `.ts` variant is a Next 15 feature)
- **PostgreSQL enum value mismatch:** `SAEnum` sends the Python attribute name (`in_progress`) not the value (`in-progress`) unless you pass `values_callable=lambda obj: [e.value for e in obj]` on the column
- **`frontend/.dockerignore` is required** — without it, the local 330MB `node_modules` is sent to the Docker build context on every build (extremely slow)
- **New frontend deps need a container rebuild** — `npm install` on the host does not propagate into the running container; run `docker compose up --build frontend` so the `npm ci` layer re-runs from the updated lockfile
- `create()`/`update()` in `project_service.py` re-query via `get_by_id()` (with `selectinload`) before returning, so `ProjectRead` can serialize `screenshots` without a lazy-load error
- Seed script needs `PYTHONPATH=/app`: `docker compose exec -w /app -e PYTHONPATH=/app backend python scripts/seed.py` (already baked into `make seed`)

## Build status

See `PLAN.md` for the full staged plan.

Stages complete so far: **Stage 1 (Scaffolding), Stage 2 (Backend Foundation), Stage 3 (Backend Admin + Storage), Stage 4 (Frontend Public Pages)**.

**Next:** Stage 5 — Frontend Admin Pages (via `frontend-designer` subagent).

### Frontend (Stage 4) notes
- Fonts: **Space Grotesk** (display), **Figtree** (body), **JetBrains Mono** (labels/metadata) — loaded via `next/font/google` in `app/layout.tsx`
- Accent: terminal green `oklch(0.74 0.17 142)`; tinted neutrals tilt toward hue ~145
- Animations use **framer-motion**: hero entrance stagger, `RevealOnScroll` (scroll reveals), `PageTransition` (route transitions), `whileHover` micro-interactions. All gated on `useReducedMotion()`
- Pages: `/`, `/projects`, `/projects/[slug]`, `/about` (stub). Client components: `HomeHero`, `NavBar`, `ProjectCard`, `TechBadge`, `ProjectFilters`, `ScreenshotCarousel`, `MarkdownContent`, `RevealOnScroll`, `PageTransition`, `BackLink`, `ExternalLink`
