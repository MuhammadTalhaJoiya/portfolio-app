from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.project import ProjectStatus
from app.schemas.project import PaginatedProjects, ProjectRead
from app.services.project_service import ProjectService

router = APIRouter()


@router.get("/projects", response_model=PaginatedProjects)
async def list_projects(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    status: Optional[ProjectStatus] = None,
    tech: Optional[str] = None,
    sort: str = Query("created_at:desc"),
    db: AsyncSession = Depends(get_db),
):
    return await ProjectService(db).get_all(
        page=page, page_size=page_size, status=status, tech=tech, sort=sort
    )


@router.get("/projects/{slug}", response_model=ProjectRead)
async def get_project(slug: str, db: AsyncSession = Depends(get_db)):
    project = await ProjectService(db).get_by_slug(slug)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.get("/tech-stack", response_model=list[str])
async def get_tech_stack(db: AsyncSession = Depends(get_db)):
    return await ProjectService(db).get_tech_stack()
