import uuid
from pathlib import Path

import aiofiles

from app.storage.base import StorageBackend

ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_FILE_SIZE = 5 * 1024 * 1024
EXTENSIONS = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}


class LocalStorageBackend(StorageBackend):
    def __init__(self, base_path: str, public_base_url: str) -> None:
        self.base_path = Path(base_path)
        self.public_base_url = public_base_url

    async def save(self, file_data: bytes, filename: str, content_type: str) -> str:
        if content_type not in ALLOWED_CONTENT_TYPES:
            raise ValueError(f"Unsupported content type: {content_type}")
        if len(file_data) > MAX_FILE_SIZE:
            raise ValueError("File exceeds 5MB limit")

        ext = EXTENSIONS[content_type]
        stored_name = f"{uuid.uuid4()}{ext}"
        dest = self.base_path / stored_name
        dest.parent.mkdir(parents=True, exist_ok=True)

        async with aiofiles.open(dest, "wb") as f:
            await f.write(file_data)

        return f"{self.public_base_url}/uploads/{stored_name}"

    async def delete(self, url: str) -> None:
        filename = url.rsplit("/", 1)[-1]
        path = self.base_path / filename
        if path.exists():
            path.unlink()
