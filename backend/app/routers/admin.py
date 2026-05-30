import uuid
from typing import Optional

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.project import ProjectCreate, ProjectRead, ProjectUpdate, ReorderScreenshots, ScreenshotRead
from app.services.project_service import ProjectService
from app.services.screenshot_service import ScreenshotService
from app.storage import storage

router = APIRouter()


@router.post("/projects", response_model=ProjectRead, status_code=201)
async def create_project(data: ProjectCreate, db: AsyncSession = Depends(get_db)):
    return await ProjectService(db).create(data)


@router.put("/projects/{project_id}", response_model=ProjectRead)
async def update_project(project_id: uuid.UUID, data: ProjectUpdate, db: AsyncSession = Depends(get_db)):
    project = await ProjectService(db).get_by_id(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return await ProjectService(db).update(project, data)


@router.delete("/projects/{project_id}", status_code=204)
async def delete_project(project_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    project = await ProjectService(db).get_by_id(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    await ProjectService(db).delete(project)


@router.post("/projects/{project_id}/screenshots", response_model=ScreenshotRead, status_code=201)
async def upload_screenshot(
    project_id: uuid.UUID,
    file: UploadFile = File(...),
    caption: Optional[str] = Form(None),
    db: AsyncSession = Depends(get_db),
):
    project = await ProjectService(db).get_by_id(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    file_data = await file.read()
    try:
        screenshot = await ScreenshotService(db, storage).upload(
            project_id=project_id,
            file_data=file_data,
            filename=file.filename or "upload",
            content_type=file.content_type or "image/jpeg",
            caption=caption,
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    return screenshot


@router.delete("/screenshots/{screenshot_id}", status_code=204)
async def delete_screenshot(screenshot_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    deleted = await ScreenshotService(db, storage).delete(screenshot_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Screenshot not found")


@router.put("/projects/{project_id}/screenshots/reorder", status_code=204)
async def reorder_screenshots(
    project_id: uuid.UUID, body: ReorderScreenshots, db: AsyncSession = Depends(get_db)
):
    project = await ProjectService(db).get_by_id(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    await ScreenshotService(db, storage).reorder(project_id, body.screenshot_ids)
