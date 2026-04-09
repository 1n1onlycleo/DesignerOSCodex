from fastapi import APIRouter, status

from app.schemas.project import ProjectCreate, ProjectDashboardSnapshot, ProjectSummary
from app.services.onboarding import onboarding_service

router = APIRouter(prefix="/projects", tags=["projects"])


@router.post("/onboard", response_model=ProjectSummary, status_code=status.HTTP_201_CREATED)
def onboard_project(payload: ProjectCreate) -> ProjectSummary:
    return onboarding_service.provision_project(payload)


@router.get("/{project_id}/dashboard-preview", response_model=ProjectDashboardSnapshot)
def dashboard_preview(project_id: str) -> ProjectDashboardSnapshot:
    return ProjectDashboardSnapshot(
        project_id=project_id,
        project_name="Emerald Residence",
        spend_total=2860000,
        spend_by_category={
            "Civil": 840000,
            "Furniture": 970000,
            "Lighting": 265000,
            "Soft Furnishings": 410000,
            "Site Labor": 375000,
        },
        active_milestones=[
            "Floor plan approved",
            "Selections in review",
            "Kitchen fabrication starts next week",
        ],
        risk_flags=[
            "Living room pendant delivery may slip by 4 days.",
            "Wardrobe laminate sample awaiting client approval.",
        ],
    )

