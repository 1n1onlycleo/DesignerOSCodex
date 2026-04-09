from typing import Literal

from pydantic import BaseModel, Field


class ProvisioningStep(BaseModel):
    step: str
    state: Literal["completed", "pending", "manual_required"]
    note: str | None = None
    link: str | None = None


class ProjectCreate(BaseModel):
    tenant_id: str = Field(description="Studio or company ID.")
    designer_id: str | None = Field(default=None, description="Primary designer owner.")
    client_name: str
    client_phone: str
    site_address: str
    site_type: Literal["residential", "commercial", "hospitality", "retail"] = "residential"
    city: str
    budget: float | None = None


class ProjectSummary(BaseModel):
    project_id: str
    project_code: str
    client_name: str
    status: Literal["active", "pending_setup", "manual_attention"]
    master_sheet_row_id: str | None = None
    drive_folder_url: str | None = None
    accounts_sheet_url: str | None = None
    photos_album_urls: dict[str, str] = Field(default_factory=dict)
    whatsapp_group_id: str | None = None
    provisioning_steps: list[ProvisioningStep]


class ProjectDashboardSnapshot(BaseModel):
    project_id: str
    project_name: str
    spend_total: float
    spend_by_category: dict[str, float]
    active_milestones: list[str]
    risk_flags: list[str]

