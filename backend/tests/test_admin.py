import uuid

import pytest
from httpx import AsyncClient


async def test_create_project(client: AsyncClient):
    r = await client.post("/api/admin/projects", json={
        "title": "Admin Created",
        "description": "Full description here.",
        "short_description": "Short.",
        "tech_stack": ["Django"],
        "status": "completed",
        "featured": True,
    })
    assert r.status_code == 201
    data = r.json()
    assert data["title"] == "Admin Created"
    assert data["slug"] == "admin-created"
    assert data["featured"] is True


async def test_update_project(client: AsyncClient):
    r = await client.post("/api/admin/projects", json={
        "title": "Update Me",
        "description": "Original description.",
        "short_description": "Short.",
        "tech_stack": [],
        "status": "completed",
    })
    project_id = r.json()["id"]

    r = await client.put(f"/api/admin/projects/{project_id}", json={
        "title": "Updated Title",
        "status": "archived",
    })
    assert r.status_code == 200
    data = r.json()
    assert data["title"] == "Updated Title"
    assert data["status"] == "archived"


async def test_update_project_not_found(client: AsyncClient):
    r = await client.put(f"/api/admin/projects/{uuid.uuid4()}", json={"title": "X"})
    assert r.status_code == 404


async def test_delete_project(client: AsyncClient):
    r = await client.post("/api/admin/projects", json={
        "title": "Delete Me",
        "description": "Will be deleted.",
        "short_description": "Short.",
        "tech_stack": [],
        "status": "completed",
    })
    project_id = r.json()["id"]
    slug = r.json()["slug"]

    r = await client.delete(f"/api/admin/projects/{project_id}")
    assert r.status_code == 204

    r = await client.get(f"/api/projects/{slug}")
    assert r.status_code == 404


async def test_delete_project_not_found(client: AsyncClient):
    r = await client.delete(f"/api/admin/projects/{uuid.uuid4()}")
    assert r.status_code == 404
