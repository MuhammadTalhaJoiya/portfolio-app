from abc import ABC, abstractmethod


class StorageBackend(ABC):
    @abstractmethod
    async def save(self, file_data: bytes, filename: str, content_type: str) -> str: ...

    @abstractmethod
    async def delete(self, url: str) -> None: ...
