from app.config import settings
from app.storage.base import StorageBackend
from app.storage.local import LocalStorageBackend


def get_storage_backend() -> StorageBackend:
    if settings.storage_backend == "local":
        return LocalStorageBackend(
            base_path=settings.local_storage_path,
            public_base_url=str(settings.public_base_url).rstrip("/"),
        )
    raise NotImplementedError(f"Storage backend '{settings.storage_backend}' not implemented")


storage: StorageBackend = get_storage_backend()
