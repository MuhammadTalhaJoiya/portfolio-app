from typing import Optional
from uuid import UUID

from slugify import slugify
from sqlalchemy import func, select, text
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.project import Project, ProjectStatus
from app.schemas.project import (
    PaginatedProjects,
    ProjectCreate,
    ProjectListRead,
    ProjectUpdate,
)

_VALID_SORT_FIELDS = {"id", "title", "status", "featured", "created_at"}


class ProjectService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    async def get_all(
        self,
        page: int = 1,
        page_size: int = 20,
        status: Optional[ProjectStatus] = None,
        tech: Optional[str] = None,
        sort: str = "created_at:desc",
    ) -> PaginatedProjects:
        query = select(Project)

        if status:
            query = query.where(Project.status == status)
        if tech:
            query = query.where(Project.tech_stack.contains([tech]))

        count_stmt = select(func.count()).select_from(query.subquery())
        total = (await self.db.execute(count_stmt)).scalar_one()

        sort_field, _, sort_dir = sort.partition(":")
        if sort_field not in _VALID_SORT_FIELDS:
            sort_field = "created_at"
        sort_col = getattr(Project, sort_field, Project.created_at)
        query = query.order_by(sort_col.desc() if sort_dir != "asc" else sort_col.asc())
        query = query.offset((page - 1) * page_size).limit(page_size)

        result = await self.db.execute(query)
        projects = result.scalars().all()

        return PaginatedProjects(
            items=[ProjectListRead.model_validate(p) for p in projects],
            total=total,
            page=page,
            page_size=page_size,
        )

    async def get_by_slug(self, slug: str) -> Optional[Project]:
        result = await self.db.execute(
            select(Project)
            .where(Project.slug == slug)
            .options(selectinload(Project.screenshots))
        )
        return result.scalar_one_or_none()

    async def get_by_id(self, project_id: UUID) -> Optional[Project]:
        result = await self.db.execute(
            select(Project)
            .where(Project.id == project_id)
            .options(selectinload(Project.screenshots))
        )
        return result.scalar_one_or_none()

    async def create(self, data: ProjectCreate) -> Project:
        base_slug = slugify(data.title)
        slug = base_slug
        counter = 1
        while True:
            existing = await self.db.execute(select(Project).where(Project.slug == slug))
            if not existing.scalar_one_or_none():
                break
            slug = f"{base_slug}-{counter}"
            counter += 1

        project = Project(**data.model_dump(), slug=slug)
        self.db.add(project)
        await self.db.flush()
        return await self.get_by_id(project.id)  # type: ignore[return-value]

    async def update(self, project: Project, data: ProjectUpdate) -> Project:
        for key, value in data.model_dump(exclude_unset=True).items():
            setattr(project, key, value)
        await self.db.flush()
        return await self.get_by_id(project.id)  # type: ignore[return-value]

    async def delete(self, project: Project) -> None:
        await self.db.delete(project)
        await self.db.flush()

    async def get_tech_stack(self) -> list[str]:
        result = await self.db.execute(
            select(func.unnest(Project.tech_stack).label("tech"))
            .distinct()
            .order_by(text("tech"))
        )
        return [row.tech for row in result.all()]
