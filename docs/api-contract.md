# DesignerOS API Contract

This is the first production-oriented API surface for the platform. Keep the API tenant-aware and idempotent from the start.

## Conventions

- Base URL: `/v1`
- Auth: JWT bearer token for app users, provider signature validation for webhooks
- Idempotency: required for onboarding, OCR ingestion, and publish jobs
- Pagination: cursor-based for activity and media feeds

## Core endpoints

### `POST /projects/onboard`

Creates the project shell and launches the provisioning workflow.

Request:

```json
{
  "tenant_id": "studio_001",
  "designer_id": "usr_014",
  "client_name": "Rhea Kapoor",
  "client_phone": "+919876543210",
  "site_address": "12 Palm Residency, Bangalore",
  "site_type": "residential",
  "city": "Bangalore",
  "budget": 8500000
}
```

Response:

```json
{
  "project_id": "9f54190a-a7d9-4d6b-92a5-ec8db02f8574",
  "project_code": "BAN-RK-3210",
  "client_name": "Rhea Kapoor",
  "status": "manual_attention",
  "master_sheet_row_id": "row_ban-rk-3210",
  "drive_folder_url": "https://drive.google.com/drive/folders/drv_ban-rk-3210",
  "accounts_sheet_url": "https://docs.google.com/spreadsheets/d/acct_ban-rk-3210/edit#gid=0",
  "photos_album_urls": {
    "Floor Plan": "https://photos.google.com/album/ban-rk-3210-floor-plan",
    "Selections": "https://photos.google.com/album/ban-rk-3210-selections"
  },
  "whatsapp_group_id": null,
  "provisioning_steps": [
    {
      "step": "Lead added to master sheet",
      "state": "completed"
    },
    {
      "step": "WhatsApp group provisioning",
      "state": "manual_required",
      "note": "WhatsApp group provisioning is running in assisted mode."
    }
  ]
}
```

### `GET /projects/{project_id}/dashboard-preview`

Returns a fast summary for dashboards, client portals, or mobile cards.

### `POST /webhooks/whatsapp`

Receives inbound WhatsApp webhook payloads.

Expected actions after ingestion:

- verify signature
- persist raw payload
- normalize into internal message/media events
- publish follow-on jobs for OCR, summarization, classification, or reminders

### Future endpoints

#### Projects and tasks

- `GET /projects`
- `GET /projects/{project_id}`
- `PATCH /projects/{project_id}`
- `POST /projects/{project_id}/tasks`
- `PATCH /tasks/{task_id}`

#### Media

- `POST /media/classify`
- `GET /projects/{project_id}/media`
- `POST /projects/{project_id}/handover-package`

#### Finance

- `POST /finance/ocr`
- `GET /projects/{project_id}/ledger`
- `POST /projects/{project_id}/payment-reminders`

#### Approvals

- `POST /approvals`
- `POST /approvals/{approval_id}/resolve`

#### Marketplace

- `POST /vendors`
- `GET /vendors/search`
- `POST /projects/{project_id}/quotes/request`

#### Social publishing

- `POST /social/assets/generate`
- `POST /social/publish`
- `GET /social/publish-jobs/{job_id}`

## Webhook normalization model

Every webhook should be converted into this internal shape before business processing:

```json
{
  "provider": "whatsapp",
  "external_event_id": "wamid.xyz",
  "tenant_id": "studio_001",
  "project_id": "prj_001",
  "event_type": "media.received",
  "occurred_at": "2026-04-09T11:20:00Z",
  "payload": {}
}
```

## API design rules

- Never make the frontend depend directly on Google or Meta payload formats.
- Keep provider adapters behind service boundaries.
- Return workflow status clearly for long-running jobs.
- Separate `accepted` from `completed` when an action is asynchronous.

