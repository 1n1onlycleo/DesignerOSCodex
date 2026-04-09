from uuid import uuid4

from app.core.config import settings
from app.core.events import DomainEvent, event_bus
from app.schemas.project import ProjectCreate, ProjectSummary, ProvisioningStep
from app.services.integrations.google_workspace import GoogleWorkspaceAdapter
from app.services.integrations.whatsapp import WhatsAppAdapter


class OnboardingService:
    def __init__(
        self,
        google_workspace: GoogleWorkspaceAdapter,
        whatsapp: WhatsAppAdapter,
    ) -> None:
        self.google_workspace = google_workspace
        self.whatsapp = whatsapp

    def provision_project(self, payload: ProjectCreate) -> ProjectSummary:
        project_id = str(uuid4())
        project_code = self._build_project_code(payload)

        master_sheet_row_id = self.google_workspace.append_master_sheet_row(
            project_code=project_code,
            client_name=payload.client_name,
        )
        drive_folder = self.google_workspace.create_client_drive_folder(
            project_code=project_code,
            client_name=payload.client_name,
        )
        accounts_sheet = self.google_workspace.create_accounts_sheet(
            project_code=project_code,
            folder_id=drive_folder.folder_id,
        )
        photos_albums = self.google_workspace.create_photos_albums(
            project_code=project_code,
            client_name=payload.client_name,
        )
        whatsapp_group = self.whatsapp.create_project_group(
            project_code=project_code,
            client_name=payload.client_name,
        )

        steps = [
            ProvisioningStep(step="Lead added to master sheet", state="completed"),
            ProvisioningStep(
                step="Client Drive folder created",
                state="completed",
                link=drive_folder.folder_url,
            ),
            ProvisioningStep(
                step="Accounts sheet created",
                state="completed",
                link=accounts_sheet.sheet_url,
            ),
            ProvisioningStep(
                step="Google Photos albums created",
                state="completed",
            ),
        ]

        if whatsapp_group.mode == "api_created":
            steps.append(
                ProvisioningStep(
                    step="WhatsApp group provisioned",
                    state="completed",
                    note=whatsapp_group.note,
                )
            )
            status = "active"
        else:
            steps.append(
                ProvisioningStep(
                    step="WhatsApp group provisioning",
                    state="manual_required",
                    note=whatsapp_group.note,
                    link=whatsapp_group.action_url,
                )
            )
            status = "manual_attention"

        summary = ProjectSummary(
            project_id=project_id,
            project_code=project_code,
            client_name=payload.client_name,
            status=status,
            master_sheet_row_id=master_sheet_row_id,
            drive_folder_url=drive_folder.folder_url,
            accounts_sheet_url=accounts_sheet.sheet_url,
            photos_album_urls=photos_albums,
            whatsapp_group_id=whatsapp_group.group_id,
            provisioning_steps=steps,
        )

        event_bus.publish(
            DomainEvent(topic="project.onboarding.requested", payload=summary.model_dump())
        )
        return summary

    def _build_project_code(self, payload: ProjectCreate) -> str:
        city = "".join(character for character in payload.city.upper() if character.isalpha())[:3]
        client = "".join(part[0].upper() for part in payload.client_name.split()[:2])
        suffix = payload.client_phone[-4:]
        return f"{city}-{client}-{suffix}"


onboarding_service = OnboardingService(
    google_workspace=GoogleWorkspaceAdapter(),
    whatsapp=WhatsAppAdapter(enable_group_api=settings.enable_whatsapp_group_api),
)
