from dataclasses import dataclass
from urllib.parse import quote


DEFAULT_ALBUMS = (
    "Floor Plan",
    "Selections",
    "Furniture",
    "Site Progress",
    "Final Handover",
)


@dataclass
class DriveFolderResult:
    folder_id: str
    folder_url: str


@dataclass
class SheetResult:
    sheet_id: str
    sheet_url: str


class GoogleWorkspaceAdapter:
    def append_master_sheet_row(self, project_code: str, client_name: str) -> str:
        return f"row_{project_code.lower()}"

    def create_client_drive_folder(self, project_code: str, client_name: str) -> DriveFolderResult:
        folder_name = quote(f"{client_name}-{project_code}")
        folder_id = f"drv_{project_code.lower()}"
        return DriveFolderResult(
            folder_id=folder_id,
            folder_url=f"https://drive.google.com/drive/folders/{folder_id}?name={folder_name}",
        )

    def create_accounts_sheet(self, project_code: str, folder_id: str) -> SheetResult:
        sheet_id = f"acct_{project_code.lower()}"
        return SheetResult(
            sheet_id=sheet_id,
            sheet_url=f"https://docs.google.com/spreadsheets/d/{sheet_id}/edit#gid=0",
        )

    def create_photos_albums(self, project_code: str, client_name: str) -> dict[str, str]:
        safe_name = quote(f"{client_name}-{project_code}")
        return {
            album: f"https://photos.google.com/album/{project_code.lower()}-{quote(album.lower())}?name={safe_name}"
            for album in DEFAULT_ALBUMS
        }

