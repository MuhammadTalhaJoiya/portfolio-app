import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.project import Screenshot
from app.storage.base import StorageBackend


class ScreenshotService:
    def __init__(self, db: AsyncSession, storage: StorageBackend) -> None:
        self.db = db
        self.storage = storage

    async def upload(
        self, project_id: uuid.UUID, file_data: bytes, filename: str, content_type: str, caption: str | None
    ) -> Screenshot:
        url = await self.storage.save(file_data, filename, content_type)

        result = await self.db.execute(
            select(Screenshot.order)
            .where(Screenshot.project_id == project_id)
            .order_by(Screenshot.order.desc())
            .limit(1)
        )
        max_order = result.scalar_one_or_none()
        next_order = (max_order + 1) if max_order is not None else 0

        screenshot = Screenshot(
            project_id=project_id,
            url=url,
            caption=caption,
            order=next_order,
        )
        self.db.add(screenshot)
        await self.db.flush()
        return screenshot

    async def delete(self, screenshot_id: uuid.UUID) -> bool:
        screenshot = await self.db.get(Screenshot, screenshot_id)
        if not screenshot:
            return False
        await self.storage.delete(screenshot.url)
        await self.db.delete(screenshot)
        return True

    async def reorder(self, project_id: uuid.UUID, screenshot_ids: list[uuid.UUID]) -> None:
        result = await self.db.execute(
            select(Screenshot).where(Screenshot.project_id == project_id)
        )
        screenshots = {s.id: s for s in result.scalars().all()}
        for index, sid in enumerate(screenshot_ids):
            if sid in screenshots:
                screenshots[sid].order = index
        await self.db.flush()
