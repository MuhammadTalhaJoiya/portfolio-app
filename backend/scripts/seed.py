import asyncio

from sqlalchemy import select

from app.database import AsyncSessionLocal
from app.models.project import Project, ProjectStatus

SEED_PROJECTS = [
    {
        "title": "Portfolio App",
        "slug": "portfolio-app",
        "short_description": "Full-stack personal portfolio with FastAPI backend and Next.js frontend.",
        "description": (
            "## Overview\n\n"
            "A personal portfolio web app built to showcase projects with a clean, "
            "considered aesthetic. Features a public-facing site with project browsing "
            "and an admin panel for content management.\n\n"
            "## Tech\n\n"
            "FastAPI handles the REST API with async SQLAlchemy and PostgreSQL. "
            "Next.js App Router serves the frontend with server-side rendering. "
            "All services run in Docker Compose for local development.\n\n"
            "## Features\n\n"
            "- Project CRUD with screenshot management\n"
            "- Drag-to-reorder screenshots\n"
            "- Pluggable storage (local → S3/Cloudinary)\n"
            "- Markdown project descriptions\n"
        ),
        "tech_stack": ["FastAPI", "Next.js", "PostgreSQL", "SQLAlchemy", "Alembic", "Tailwind CSS", "Docker"],
        "github_url": "https://github.com/example/portfolio-app",
        "live_url": None,
        "status": ProjectStatus.in_progress,
        "featured": True,
    },
    {
        "title": "Data Pipeline Dashboard",
        "slug": "data-pipeline-dashboard",
        "short_description": "Real-time monitoring dashboard for distributed data pipelines.",
        "description": (
            "## Overview\n\n"
            "A monitoring dashboard for observing the health and throughput of "
            "distributed ETL pipelines in real time.\n\n"
            "## Architecture\n\n"
            "WebSocket-driven updates push pipeline metrics to the browser without "
            "polling. Metrics are stored in TimescaleDB for time-series queries.\n\n"
            "## Features\n\n"
            "- Live pipeline status and error rates\n"
            "- Historical throughput charts\n"
            "- Alert thresholds with email notifications\n"
            "- Per-stage latency breakdown\n"
        ),
        "tech_stack": ["Python", "FastAPI", "WebSockets", "React", "TimescaleDB", "Grafana"],
        "github_url": "https://github.com/example/pipeline-dashboard",
        "live_url": None,
        "status": ProjectStatus.completed,
        "featured": True,
    },
    {
        "title": "CLI Task Manager",
        "slug": "cli-task-manager",
        "short_description": "A keyboard-driven terminal task manager with SQLite persistence.",
        "description": (
            "## Overview\n\n"
            "A fast, keyboard-driven task manager that lives entirely in the terminal. "
            "No electron, no web views — just a TUI built with Textual.\n\n"
            "## Features\n\n"
            "- Projects, tags, and due dates\n"
            "- Fuzzy search across all tasks\n"
            "- SQLite persistence with migrations\n"
            "- Export to Markdown or JSON\n"
            "- Configurable keybindings\n"
        ),
        "tech_stack": ["Python", "Textual", "SQLite", "Click"],
        "github_url": "https://github.com/example/cli-task-manager",
        "live_url": None,
        "status": ProjectStatus.completed,
        "featured": False,
    },
]


async def seed() -> None:
    async with AsyncSessionLocal() as db:
        for data in SEED_PROJECTS:
            existing = await db.execute(select(Project).where(Project.slug == data["slug"]))
            if existing.scalar_one_or_none():
                print(f"  skip: {data['slug']} already exists")
                continue

            project = Project(**data)
            db.add(project)
            await db.flush()
            print(f"  created: {data['slug']}")

        await db.commit()
    print("Seed complete.")


if __name__ == "__main__":
    asyncio.run(seed())
