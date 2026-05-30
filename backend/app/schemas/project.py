from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.project import ProjectStatus


class ScreenshotRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    url: str
    caption: Optional[str]
    order: int


class ProjectBase(BaseModel):
    title: str
    description: str
    short_description: str
    tech_stack: list[str] = []
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    status: ProjectStatus = ProjectStatus.completed
    featured: bool = False


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    short_description: Optional[str] = None
    tech_stack: Optional[list[str]] = None
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    status: Optional[ProjectStatus] = None
    featured: Optional[bool] = None


class ProjectListRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    title: str
    slug: str
    short_description: str
    tech_stack: list[str]
    status: ProjectStatus
    featured: bool
    created_at: datetime


class ProjectRead(ProjectBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    slug: str
    created_at: datetime
    screenshots: list[ScreenshotRead] = []


class PaginatedProjects(BaseModel):
    items: list[ProjectListRead]
    total: int
    page: int
    page_size: int


class ReorderScreenshots(BaseModel):
    screenshot_ids: list[UUID]
