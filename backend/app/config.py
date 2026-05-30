from typing import Literal
from pydantic import AnyHttpUrl
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    database_url: str
    storage_backend: Literal["local", "s3", "cloudinary"] = "local"
    local_storage_path: str = "./uploads"
    public_base_url: AnyHttpUrl = "http://localhost:8000"
    cors_origins: list[AnyHttpUrl] = ["http://localhost:3000"]


settings = Settings()
