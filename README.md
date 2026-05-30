# Portfolio App

A personal portfolio web app built with FastAPI + Next.js.

## Prerequisites

- Docker & Docker Compose
- Make

## Setup

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## Development

```bash
make dev      # start all services
make migrate  # apply database migrations
make seed     # insert sample data
```

## Architecture

```
portfolio-app/
├── backend/    FastAPI + SQLAlchemy + Alembic (Python 3.11)
├── frontend/   Next.js 14 App Router + TypeScript + Tailwind
└── postgres    PostgreSQL 16
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | — |
| `STORAGE_BACKEND` | `local`, `s3`, or `cloudinary` | `local` |
| `LOCAL_STORAGE_PATH` | Upload directory | `./uploads` |
| `PUBLIC_BASE_URL` | Base URL for file URLs | `http://localhost:8000` |
| `CORS_ORIGINS` | Allowed origins (JSON list) | `["http://localhost:3000"]` |

### Frontend (`frontend/.env`)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | API URL for browser fetches |
| `API_URL` | API URL for SSR fetches (Docker internal) |

## Deployment

Deployable to Railway or Render. Local storage is ephemeral — swap to S3 by adding one class to `backend/app/storage/`.

- Set `DATABASE_URL`, `PUBLIC_BASE_URL`, `CORS_ORIGINS` on the backend service
- Set `NEXT_PUBLIC_API_URL` and `API_URL` on the frontend service
- Health check path: `/healthz`
