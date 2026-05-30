import pytest
from httpx import AsyncClient


async def test_healthz(client: AsyncClient):
    r = await client.get("/healthz")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


async def test_list_projects_empty(client: AsyncClient):
    r = await client.get("/api/projects")
    assert r.status_code == 200
    data = r.json()
    assert data["items"] == []
    assert data["total"] == 0


async def test_create_and_retrieve_project(client: AsyncClient):
    payload = {
        "title": "Test Project",
        "description": "## Hello\n\nTest description.",
        "short_description": "Short desc",
        "tech_stack": ["Python", "FastAPI"],
        "status": "completed",
        "featured": False,
    }
    r = await client.post("/api/admin/projects", json=payload)
    assert r.status_code == 201
    created = r.json()
    assert created["slug"] == "test-project"

    r = await client.get(f"/api/projects/{created['slug']}")
    assert r.status_code == 200
    assert r.json()["title"] == "Test Project"


async def test_list_projects_pagination(client: AsyncClient):
    for i in range(3):
        await client.post("/api/admin/projects", json={
            "title": f"Paged Project {i}",
            "description": "desc",
            "short_description": "short",
            "tech_stack": [],
            "status": "completed",
        })

    r = await client.get("/api/projects?page=1&page_size=2")
    assert r.status_code == 200
    data = r.json()
    assert len(data["items"]) <= 2
    assert data["page"] == 1


async def test_filter_by_tech(client: AsyncClient):
    await client.post("/api/admin/projects", json={
        "title": "Tech Filter Project",
        "description": "desc",
        "short_description": "short",
        "tech_stack": ["UniqueFramework"],
        "status": "completed",
    })

    r = await client.get("/api/projects?tech=UniqueFramework")
    assert r.status_code == 200
    items = r.json()["items"]
    assert len(items) >= 1
    assert all("UniqueFramework" in p["tech_stack"] for p in items)


async def test_filter_by_status(client: AsyncClient):
    await client.post("/api/admin/projects", json={
        "title": "In Progress Project",
        "description": "desc",
        "short_description": "short",
        "tech_stack": [],
        "status": "in-progress",
    })

    r = await client.get("/api/projects?status=in-progress")
    assert r.status_code == 200
    items = r.json()["items"]
    assert len(items) >= 1
    assert all(p["status"] == "in-progress" for p in items)


async def test_sort_by_created_at(client: AsyncClient):
    r = await client.get("/api/projects?sort=created_at:asc")
    assert r.status_code == 200


async def test_get_project_not_found(client: AsyncClient):
    r = await client.get("/api/projects/does-not-exist")
    assert r.status_code == 404


async def test_tech_stack_endpoint(client: AsyncClient):
    r = await client.get("/api/tech-stack")
    assert r.status_code == 200
    assert isinstance(r.json(), list)
