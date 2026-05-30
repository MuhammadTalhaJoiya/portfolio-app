import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import NullPool

from app.database import Base, get_db
from app.main import app
from app.storage.base import StorageBackend

TEST_DATABASE_URL = "postgresql+asyncpg://portfolio:portfolio@postgres:5432/portfolio_test"


class MockStorageBackend(StorageBackend):
    async def save(self, file_data: bytes, filename: str, content_type: str) -> str:
        if content_type not in {"image/jpeg", "image/png", "image/webp"}:
            raise ValueError(f"Unsupported content type: {content_type}")
        if len(file_data) > 5 * 1024 * 1024:
            raise ValueError("File exceeds 5MB limit")
        return f"http://localhost:8000/uploads/mock-{filename}"

    async def delete(self, url: str) -> None:
        pass


@pytest.fixture(scope="session")
async def engine():
    _engine = create_async_engine(TEST_DATABASE_URL, poolclass=NullPool)
    async with _engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield _engine
    async with _engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await _engine.dispose()


@pytest.fixture()
async def db_session(engine):
    _factory = async_sessionmaker(engine, expire_on_commit=False)
    async with _factory() as session:
        await session.execute(text("TRUNCATE TABLE screenshots, projects RESTART IDENTITY CASCADE"))
        await session.commit()
        yield session
        await session.rollback()


@pytest.fixture()
async def client(db_session: AsyncSession):
    import app.routers.admin as admin_module
    original_storage = admin_module.storage
    admin_module.storage = MockStorageBackend()

    async def override_get_db():
        try:
            yield db_session
            await db_session.commit()
        except Exception:
            await db_session.rollback()
            raise

    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()
    admin_module.storage = original_storage
