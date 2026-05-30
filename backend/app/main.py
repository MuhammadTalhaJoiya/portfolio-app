import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.routers import admin, public


@asynccontextmanager
async def lifespan(app: FastAPI):
    os.makedirs(settings.local_storage_path, exist_ok=True)
    yield


app = FastAPI(title="Portfolio API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[str(o).rstrip("/") for o in settings.cors_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs(settings.local_storage_path, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.local_storage_path), name="uploads")

app.include_router(public.router, prefix="/api")
app.include_router(admin.router, prefix="/api/admin")


@app.get("/healthz")
async def healthz():
    return {"status": "ok"}
