import uuid

import pytest
from httpx import AsyncClient


async def _create_project(client: AsyncClient, title: str = "Screenshot Project") -> dict:
    r = await client.post("/api/admin/projects", json={
        "title": title,
        "description": "desc",
        "short_description": "short",
        "tech_stack": [],
        "status": "completed",
    })
    assert r.status_code == 201
    return r.json()


async def test_upload_screenshot(client: AsyncClient):
    project = await _create_project(client)
    project_id = project["id"]

    r = await client.post(
        f"/api/admin/projects/{project_id}/screenshots",
        files={"file": ("shot.jpg", b"fake-image-data", "image/jpeg")},
        data={"caption": "My caption"},
    )
    assert r.status_code == 201
    data = r.json()
    assert "url" in data
    assert data["caption"] == "My caption"
    assert data["order"] == 0


async def test_upload_second_screenshot_increments_order(client: AsyncClient):
    project = await _create_project(client, "Order Test")
    project_id = project["id"]

    await client.post(
        f"/api/admin/projects/{project_id}/screenshots",
        files={"file": ("a.jpg", b"data", "image/jpeg")},
    )
    r = await client.post(
        f"/api/admin/projects/{project_id}/screenshots",
        files={"file": ("b.jpg", b"data", "image/jpeg")},
    )
    assert r.status_code == 201
    assert r.json()["order"] == 1


async def test_upload_invalid_content_type(client: AsyncClient):
    project = await _create_project(client, "Invalid Type")
    r = await client.post(
        f"/api/admin/projects/{project['id']}/screenshots",
        files={"file": ("doc.pdf", b"data", "application/pdf")},
    )
    assert r.status_code == 422


async def test_reorder_screenshots(client: AsyncClient):
    project = await _create_project(client, "Reorder Test")
    project_id = project["id"]

    ids = []
    for name in ("a.jpg", "b.jpg", "c.jpg"):
        r = await client.post(
            f"/api/admin/projects/{project_id}/screenshots",
            files={"file": (name, b"data", "image/jpeg")},
        )
        ids.append(r.json()["id"])

    reversed_ids = list(reversed(ids))
    r = await client.put(
        f"/api/admin/projects/{project_id}/screenshots/reorder",
        json={"screenshot_ids": reversed_ids},
    )
    assert r.status_code == 204

    r = await client.get(f"/api/projects/{project['slug']}")
    screenshots = r.json()["screenshots"]
    assert [s["id"] for s in screenshots] == reversed_ids


async def test_delete_screenshot(client: AsyncClient):
    project = await _create_project(client, "Delete Screenshot")
    project_id = project["id"]

    r = await client.post(
        f"/api/admin/projects/{project_id}/screenshots",
        files={"file": ("shot.jpg", b"data", "image/jpeg")},
    )
    screenshot_id = r.json()["id"]

    r = await client.delete(f"/api/admin/screenshots/{screenshot_id}")
    assert r.status_code == 204

    r = await client.get(f"/api/projects/{project['slug']}")
    assert r.json()["screenshots"] == []


async def test_delete_screenshot_not_found(client: AsyncClient):
    r = await client.delete(f"/api/admin/screenshots/{uuid.uuid4()}")
    assert r.status_code == 404
