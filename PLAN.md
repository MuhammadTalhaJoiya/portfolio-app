# Portfolio App — Build Plan

## Context

Building a full-stack personal portfolio web app from a blank repo. The user already completed design setup: `PRODUCT.md` and `DESIGN.md` exist at the repo root, and the `impeccable` design skill is installed at `.agents/skills/impeccable/`. The design system is seeded but all color/font tokens are `[to be resolved during implementation]` — the `frontend-designer` subagent resolves them before writing any component.

**Key constraint:** All frontend work is delegated to the `frontend-designer` subagent. The main agent only scaffolds and builds backend.

---

## Current Baseline

Present: `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `skills-lock.json`, `.agents/skills/impeccable/`, `.claude/skills/impeccable -> symlink`  
Missing: everything else (backend, frontend, Docker, Makefile, .gitignore, README, `.claude/agents/`)

---

## Stage 1 — Scaffolding

**Stop after:** `docker compose up` starts all three services cleanly.

### File creation order (dependencies matter)

1. `.gitignore` — Python (`__pycache__`, `*.pyc`, `.venv`, `*.egg-info`), Node (`node_modules`, `.next`, `out`), env files (`.env`), uploads (`backend/uploads/`), `.impeccable/`, OS noise
2. `README.md` — skeleton: title, one-liner, stubbed Setup / Development / Deployment sections
3. `Makefile` — `.PHONY` all targets; tabs not spaces:
   ```makefile
   dev:      docker compose up --build
   migrate:  docker compose exec backend alembic upgrade head
   seed:     docker compose exec backend python scripts/seed.py
   test:     docker compose exec backend pytest tests/ -v
   lint:     docker compose exec backend ruff check . && docker compose run --rm frontend npm run lint
   ```
4. `docker-compose.yml` — four services: `postgres` (16-alpine), `backend`, `frontend`. Service name `postgres` is the hostname in `DATABASE_URL`. Backend `depends_on: postgres: condition: service_healthy`. Frontend `depends_on: backend`. **Two env vars for Next.js:** `NEXT_PUBLIC_API_URL=http://localhost:8000` (browser) and `API_URL=http://backend:8000` (SSR inside Docker).
5. `backend/Dockerfile` — multi-stage: builder installs deps, production copies site-packages + app; CMD `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4`; dev override uses `--reload`
6. `frontend/Dockerfile` — three-stage: deps (`npm ci`), builder (`npm run build`), runner (standalone); requires `output: 'standalone'` in `next.config.ts`
7. `backend/requirements.txt`:
   ```
   fastapi==0.115.0, uvicorn[standard]==0.30.0, sqlalchemy[asyncio]==2.0.36,
   asyncpg==0.30.0, alembic==1.13.3, pydantic[email]==2.9.2,
   pydantic-settings==2.5.2, python-multipart==0.0.12, aiofiles==24.1.0,
   Pillow==11.0.0, python-slugify==8.0.4,
   pytest==8.3.3, pytest-asyncio==0.24.0, httpx==0.27.2, ruff==0.7.0
   ```
8. `backend/.env.example` and `frontend/.env.example`
9. `frontend/package.json` — Next.js 14.2.x, react-markdown ^9, react-hook-form ^7.53, zod ^3.23, @hookform/resolvers ^3.9, @hello-pangea/dnd ^16.6, remark-gfm ^4
10. `frontend/tsconfig.json` — strict mode, `"paths": {"@/*": ["./*"]}`
11. `frontend/tailwind.config.ts` — stub only; tokens resolved by `frontend-designer` in Stage 4
12. `frontend/next.config.ts` — `output: 'standalone'`, `images.remotePatterns` for localhost and backend hostname; `transpilePackages: ['react-markdown', 'remark-gfm']`
13. `frontend/app/layout.tsx` + `frontend/app/page.tsx` — stubs only (enough to compile)
14. `.claude/agents/frontend-designer.md` — the subagent definition (exact content from spec)

---

## Stage 2 — Backend Foundation

**Stop after:** `curl` verifies all public endpoints return expected responses.

**Strict ordering:** `config.py → database.py → models/ → schemas/ → alembic env.py → migration → services/ → routers/public.py → main.py → seed script`

### Key files

**`backend/app/config.py`** — `pydantic-settings BaseSettings`; reads `.env`; one module-level `settings` singleton:
```python
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    database_url: str
    storage_backend: Literal["local", "s3", "cloudinary"] = "local"
    local_storage_path: str = "./uploads"
    public_base_url: AnyHttpUrl = "http://localhost:8000"
    cors_origins: list[AnyHttpUrl] = ["http://localhost:3000"]
```

**`backend/app/database.py`** — `create_async_engine`, `async_sessionmaker`. Critical: `expire_on_commit=False` (prevents `DetachedInstanceError`). `get_db` generator commits on success, rolls back on exception.

**`backend/app/models/project.py`** — SQLAlchemy 2.0 mapped columns:
- `id`: `UUID(as_uuid=True)`, PK, `default=uuid.uuid4`
- `tech_stack`: `ARRAY(String)` from `sqlalchemy.dialects.postgresql`
- `status`: `SAEnum(ProjectStatus, name="project_status")`
- `screenshots`: relationship with `selectinload`, `cascade="all, delete-orphan"`, `order_by="Screenshot.order"`
- `expire_on_commit=False` is set on the session, not the model

**`backend/app/models/__init__.py`** — must import `Project, Screenshot` so Alembic autogenerate sees them

**`backend/app/schemas/project.py`** — Pydantic v2; `model_config = {"from_attributes": True}`:
- `ScreenshotRead`, `ProjectBase`, `ProjectCreate`, `ProjectUpdate` (all Optional fields), `ProjectRead`, `ProjectListRead` (lighter, no full description), `PaginatedProjects`, `ReorderScreenshots`

**Alembic setup:**
- `backend/alembic.ini` — `script_location = alembic`
- `backend/alembic/env.py` — async-aware: uses `async_engine_from_config` + `NullPool`; sets URL from `settings.database_url`; imports `Base` and all models before `target_metadata = Base.metadata`
- **Gotcha:** generated migration may have `create_type=False` on the enum — verify it creates `project_status` type; if not, add `op.execute("CREATE TYPE project_status AS ENUM ('in-progress', 'completed', 'archived')")` before table creation
- **Gotcha:** ARRAY column needs `from sqlalchemy.dialects import postgresql` in migration file

**`backend/app/services/project_service.py`** — `ProjectService(db: AsyncSession)`:
- `get_all()`: pagination, filter by status/tech (`ANY(tech_stack)` for tech filter), sort parsing (`field:direction`)
- `get_by_slug()`: `selectinload(Project.screenshots)` — never lazy-load in async
- `create()`: `slugify(title)`, uniqueness check loop, `flush()` before `refresh()`
- `get_tech_stack()`: `SELECT DISTINCT unnest(tech_stack)` via `func.unnest(Project.tech_stack)`

**`backend/app/routers/public.py`** — three routes: `GET /projects`, `GET /projects/{slug}`, `GET /tech-stack`

**`backend/app/main.py`** — lifespan creates upload dir; `CORSMiddleware` from env; `StaticFiles` mounts `/uploads`; includes `public.router` at `/api` and `admin.router` at `/api/admin`; `GET /healthz`

**`backend/scripts/seed.py`** — 3 sample projects; checks for existing slug before inserting; `asyncio.run(seed())`

**`backend/pyproject.toml`**:
```toml
[tool.ruff]
line-length = 100
target-version = "py311"
select = ["E", "F", "I", "N", "UP"]

[tool.pytest.ini_options]
asyncio_mode = "auto"
```

### Stage 2 verification
```bash
curl http://localhost:8000/healthz          # {"status":"ok"}
curl "http://localhost:8000/api/projects"   # {"items":[],...}
make seed
curl "http://localhost:8000/api/projects"   # 3 items
curl http://localhost:8000/api/tech-stack   # ["FastAPI","Next.js",...]
curl http://localhost:8000/api/projects/portfolio-app  # full object
```

---

## Stage 3 — Backend Admin + Storage

**Stop after:** `make test` passes all tests.

### Storage abstraction

**`backend/app/storage/base.py`** — ABC with two methods:
```python
class StorageBackend(ABC):
    @abstractmethod
    async def save(self, file_data: bytes, filename: str, content_type: str) -> str: ...
    @abstractmethod
    async def delete(self, url: str) -> None: ...
```
Adding S3/Cloudinary = one new subclass + update `get_storage_backend()` switch. No other changes needed.

**`backend/app/storage/local.py`** — `LocalStorageBackend(base_path, public_base_url)`:
- Validates `content_type` in `{"image/jpeg", "image/png", "image/webp"}`
- Validates `len(file_data) <= 5 * 1024 * 1024`
- Saves as `{uuid4}{ext}`, returns `{public_base_url}/uploads/{filename}`
- `delete()` strips filename from URL, unlinks if exists

**`backend/app/storage/__init__.py`** — factory `get_storage_backend()`, module-level `storage = get_storage_backend()`

### Services

**`backend/app/services/screenshot_service.py`** — `ScreenshotService(db, storage)`:
- `upload()`: calls `storage.save()`, determines `max_order + 1`, creates `Screenshot`, `flush()`
- `delete()`: `db.get(Screenshot, id)`, `storage.delete(url)`, `db.delete(screenshot)`
- `reorder()`: maps IDs to screenshots, assigns `order = index`, `flush()`

**`backend/app/routers/admin.py`** — six routes under `/api/admin`:
- `POST /projects` (201), `PUT /projects/{id}`, `DELETE /projects/{id}` (204)
- `POST /projects/{id}/screenshots` (201) — `UploadFile = File(...)`, `caption = Form(None)`, reads bytes, delegates to `ScreenshotService`
- `DELETE /screenshots/{id}` (204)
- `PUT /projects/{id}/screenshots/reorder` — body: `ReorderScreenshots`

### Tests

**`backend/tests/conftest.py`**:
- Session-scoped engine on `portfolio_test` database; `create_all` on setup, `drop_all` on teardown
- Per-test `db_session` fixture with rollback after each test
- `MockStorageBackend` returns predictable URLs without writing files
- `client` fixture: `app.dependency_overrides[get_db]`, `AsyncClient(transport=ASGITransport(app=app))`

**Test files** — happy path for each:
- `test_projects.py`: healthz, empty list, create + retrieve, pagination, filter by tech, filter by status, sort
- `test_admin.py`: create project, update project, delete project
- `test_screenshots.py`: upload (multipart), reorder, delete

---

## Stage 4 — Frontend Public Pages (via frontend-designer subagent)

**This entire stage is delegated.** Main agent writes the delegation brief; `frontend-designer` does all implementation.

### Delegation brief contents

1. **Token resolution first** (before any component code):
   - OKLCH accent: not a generic blue; distinctive editorial choice
   - Tinted neutrals: surface, surface-raised, text-primary, text-secondary, border; all OKLCH with chroma ≥ 0.005
   - Font pairing: serif display (NOT Fraunces/Playfair/Cormorant) + sans body (NOT Inter/DM Sans); check `reference/brand.md` font procedure
   - Update `tailwind.config.ts` and `.impeccable/design.json` with resolved values

2. **`frontend/lib/api.ts`** — typed client; `baseUrl` switch: `typeof window === 'undefined' ? process.env.API_URL : process.env.NEXT_PUBLIC_API_URL`; exports types: `ProjectStatus`, `Screenshot`, `ProjectListItem`, `Project`, `PaginatedProjects`; functions: `getProjects()`, `getProject(slug)`, `getTechStack()`

3. **Pages:** `/` (hero + asymmetric featured grid — NOT identical cards), `/projects` (filters + search, empty state), `/projects/[slug]` (carousel, react-markdown, tech badges, links)

4. **Components:** `NavBar`, `TechBadge`, `ProjectCard`, `ScreenshotCarousel`, `MarkdownContent` (must be `"use client"` — react-markdown v9 is ESM-only)

5. **After building:** `/impeccable polish` + `/impeccable audit` on each page; report P0/P1 findings

### Stage 4 review checklist
- Font pairing not on reflex-reject list
- Accent used ≤10% of any screen
- Hero communicates discipline/level/personality before first scroll
- `/projects` is NOT a Bootstrap grid
- Markdown renders correctly on detail page
- Responsive to 375px
- `prefers-reduced-motion` present in CSS

---

## Stage 5 — Frontend Admin Pages (via frontend-designer subagent)

**Delegated.** Register: **product** (not brand) — apply `reference/product.md`, calm and functional.

### Delegation brief contents

1. **Admin API functions** to add to `frontend/lib/api.ts`: `createProject`, `updateProject`, `deleteProject`, `uploadScreenshot`, `deleteScreenshot`, `reorderScreenshots`

2. **Pages:**
   - `/admin` — project list, status badges, featured toggle, edit/delete, confirm before delete
   - `/admin/projects/new` — `react-hook-form` + `zod`; all fields with validation; POST then redirect
   - `/admin/projects/[id]/edit` — pre-populated form + screenshot management inline

3. **Screenshot management** (`ScreenshotManager.tsx` must be `"use client"`):
   - `@hello-pangea/dnd` for drag-reorder — calls `PUT /api/admin/projects/{id}/screenshots/reorder` on drop
   - Upload: file input + caption + submit → `POST /api/admin/projects/{id}/screenshots`
   - Delete per screenshot → `DELETE /api/admin/screenshots/{id}`
   - `next/image` for previews

4. **After building:** `/impeccable harden` on all admin forms (error states, loading states, empty states)

### Stage 5 manual verification
- Create project through admin → appears in public `/projects`
- Upload screenshots → appear in carousel
- Drag-reorder → order persists after reload
- Delete project → disappears from list

---

## Stage 6 — Final Pass

1. **README.md** — complete: prerequisites, `make dev` quickstart, architecture diagram (text), env vars table, deployment notes (Railway/Render), subagent usage guide

2. **Docker end-to-end:**
   ```bash
   docker compose down -v && docker compose up --build -d
   make migrate && make seed
   curl http://localhost:8000/healthz
   curl http://localhost:3000
   ```
   Verify SSR calls use `http://backend:8000` (no hydration mismatch on first load)

3. **Deployment notes (in README):**
   - Local storage is ephemeral on Railway/Render — storage abstraction makes S3 a single new class
   - Railway: set `DATABASE_URL`, `PUBLIC_BASE_URL`, `CORS_ORIGINS`; healthcheck path `/healthz`
   - Frontend: `NEXT_PUBLIC_API_URL` (public) + `API_URL` (private internal for SSR)

---

## Cross-Cutting Gotchas

| Gotcha | Solution |
|---|---|
| Alembic enum `create_type=False` | Verify migration creates `project_status` type; add `op.execute("CREATE TYPE ...")` if missing |
| ARRAY in migration | Needs `from sqlalchemy.dialects import postgresql` import |
| Lazy loads in async SQLAlchemy | Always `selectinload` in the query; never access relationship after commit |
| `DetachedInstanceError` after commit | `expire_on_commit=False` on session factory |
| `flush()` vs `commit()` | Use `flush()` in service to get DB-generated ID; `commit()` in route or `get_db` handler |
| Docker SSR URL | `API_URL=http://backend:8000` for server-side; `NEXT_PUBLIC_API_URL=http://localhost:8000` for browser |
| react-markdown ESM-only | `transpilePackages` in `next.config.ts` + `"use client"` on `MarkdownContent` |
| `@hello-pangea/dnd` DOM-only | `ScreenshotManager.tsx` must be `"use client"` |
| `asyncio_mode = "auto"` missing | Async tests silently pass without running; must be in `pyproject.toml` |
| Models not imported in `alembic/env.py` | Autogenerate produces empty migration; import all models before `target_metadata` |

---

## Critical Files

- `backend/app/database.py` — async session factory; foundation for all services
- `backend/alembic/env.py` — async Alembic env; imports all models, uses `NullPool`
- `backend/app/models/project.py` — must exist before any migration
- `backend/app/storage/base.py` — the ABC that enables S3/Cloudinary swap without rewriting
- `frontend/lib/api.ts` — sole HTTP boundary; `typeof window` branch is the Docker networking seam
- `.claude/agents/frontend-designer.md` — gates all frontend output quality

---

## Verification (end-to-end)

```bash
make dev                        # all containers up
make migrate                    # schema applied
make seed                       # 3 sample projects inserted
make test                       # backend tests pass
curl http://localhost:8000/healthz
curl "http://localhost:8000/api/projects"
curl http://localhost:3000      # frontend loads, shows seeded projects
# Admin: http://localhost:3000/admin — create/edit/delete projects
# Swagger: http://localhost:8000/docs
```
