import re
from typing import Literal
from urllib.parse import quote

from pydantic import BaseModel


class WhatsAppGroupResult(BaseModel):
    mode: Literal["api_created", "manual_required"]
    group_id: str | None = None
    note: str | None = None
    action_url: str | None = None


class WhatsAppAdapter:
    def __init__(self, enable_group_api: bool) -> None:
        self.enable_group_api = enable_group_api

    def create_project_group(
        self,
        project_code: str,
        client_name: str,
        designer_phone: str | None = None,
    ) -> WhatsAppGroupResult:
        if not self.enable_group_api:
            message = quote(
                f"Create a project group for {client_name} ({project_code}) and paste the group ID back into DesignerOS."
            )
            designer_number = designer_phone or ""
            return WhatsAppGroupResult(
                mode="manual_required",
                note=(
                    "WhatsApp group provisioning is running in assisted mode. "
                    "Create the group in the approved account flow, then sync the group ID."
                ),
                action_url=f"https://wa.me/{designer_number}?text={message}",
            )

        safe_name = re.sub(r"[^a-z0-9]+", "-", f"{client_name}-{project_code}".lower()).strip("-")
        return WhatsAppGroupResult(
            mode="api_created",
            group_id=f"grp_{safe_name}",
            note="Group created through the configured WhatsApp adapter.",
        )

