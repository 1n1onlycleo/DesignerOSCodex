from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = "DesignerOS API"
    environment: str = "development"
    api_prefix: str = "/v1"
    frontend_origin: str = "http://localhost:5173"
    database_url: str = "postgresql+psycopg://designeros:designeros@localhost:5432/designeros"
    redis_url: str = "redis://localhost:6379/0"

    google_master_sheet_id: str | None = None
    google_drive_root_folder_id: str | None = None
    google_service_account_json: str | None = None

    whatsapp_access_token: str | None = None
    whatsapp_phone_number_id: str | None = None
    whatsapp_business_account_id: str | None = None
    whatsapp_verify_token: str = "designeros-dev-token"
    enable_whatsapp_group_api: bool = False

    meta_app_id: str | None = None
    meta_app_secret: str | None = None
    instagram_page_id: str | None = None
    facebook_page_id: str | None = None

    ai_provider: str = "stub"


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

