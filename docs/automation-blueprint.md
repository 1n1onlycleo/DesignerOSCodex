# DesignerOS Automation Blueprint

## Design principles

- fast acknowledgement, slow processing
- every external action wrapped in an idempotent workflow
- AI is assistive, not silently authoritative
- manual override is part of the product, not an exception

## Workflow ownership

| Workflow type | Primary owner |
| --- | --- |
| timed reminders | n8n |
| simple syncs to Sheets | n8n |
| webhook fan-out | FastAPI + queue |
| OCR and normalization | Python workers |
| image classification | Python workers |
| PDF and reel generation | Python workers |
| approval notifications | n8n |

## Workflow 1: Client onboarding

Trigger: `lead.submitted`

```mermaid
sequenceDiagram
    participant User as Lead Form
    participant API as FastAPI
    participant DB as PostgreSQL
    participant N8N as n8n
    participant Google as Google Workspace
    participant WA as WhatsApp Adapter

    User->>API: Submit client data
    API->>DB: Create lead + project shell
    API->>DB: Write outbox event
    API->>N8N: Start provisioning workflow
    N8N->>Google: Append master sheet row
    N8N->>Google: Create Drive folder
    N8N->>Google: Create accounts sheet
    N8N->>Google: Create Photos albums
    N8N->>WA: Create group or assisted task
    N8N->>API: Return provisioning result
    API->>DB: Update project integration metadata
```

### Output

- project created
- master sheet row ID stored
- drive folder URL stored
- accounts sheet URL stored
- photo album URLs stored
- WhatsApp group ID stored or manual task created

## Workflow 2: WhatsApp media ingestion

Trigger: `whatsapp.media.received`

```mermaid
flowchart TD
    A["Webhook payload received"] --> B["Persist raw event"]
    B --> C["Normalize message and detect media type"]
    C --> D["Download media and store metadata"]
    D --> E{"Media type"}
    E -->|bill or cheque| F["Run OCR + entity extraction"]
    E -->|image or video| G["Run category classifier"]
    E -->|voice note| H["Run transcription + summary"]
    F --> I["Upsert finance entry"]
    G --> J["Move item to album bucket"]
    H --> K["Create chat summary or task"]
    I --> L["Sync account sheet + notify designer"]
    J --> M["Update dashboard and gallery"]
    K --> M
```

### OCR path

1. detect text from bill image
2. extract amount, vendor, date, payment mode, notes
3. assign confidence score
4. if confidence is low, raise review task
5. write approved result to finance ledger and account sheet

## Workflow 3: Smart photo organization

Trigger: media classified as site photo

Rules:

- `Floor Plan`: plan drawings, PDFs, technical layouts
- `Selections`: swatches, materials, catalogs, sample boards
- `Furniture`: loose furniture, joinery references, styling items
- `Site Progress`: on-site progress photos and videos
- `Final Handover`: polished final photography and walkthrough media

### Recommended pipeline

1. create perceptual hash for dedupe
2. classify with multimodal model
3. allow designer override in dashboard
4. sync confirmed category to Drive folder metadata and Photos album placement

## Workflow 4: Floor plan intelligence

Trigger: media classified as floor plan

Steps:

1. store original asset and version metadata
2. detect file type: PDF, image, CAD export
3. create a parsed design brief:
   - rooms
   - adjacencies
   - probable dimensions if available
   - circulation observations
4. generate assisted outputs:
   - 2D zoning concept
   - 3D concept preview
   - AI suggestions for layout improvement
5. open a review task for the assigned designer
6. on approval, share revision with client

### Product truth

The first release should position this as AI-assisted concepting, not final CAD automation.

## Workflow 5: Final handover automation

Trigger: milestone `Final styling complete`

Steps:

1. gather curated assets from `Final Handover`
2. draft image descriptions and design story
3. build a magazine-style PDF using HTML templates plus PDF rendering
4. generate:
   - client handover PDF
   - studio case study draft
   - testimonial request draft
5. save outputs to Drive and surface in dashboard

## Workflow 6: Social media automation

Trigger: `social.publish.requested`

Steps:

1. select approved handover images and clips
2. generate caption variants by brand voice
3. assemble reel with intro, transitions, overlays, outro
4. attach music from approved internal or licensed library
5. send preview for approval
6. publish to Instagram and Facebook adapters
7. store publish job IDs and engagement metrics

## Workflow 7: Payments and reminders

Trigger: invoice due date or milestone billing checkpoint

n8n flow:

1. query pending finance entries
2. detect overdue or upcoming reminders
3. send WhatsApp or email reminder
4. log reminder timestamp and next reminder date
5. escalate to designer dashboard after repeated failures

## Workflow 8: Approval flows

Objects that should support approvals:

- estimates and quotes
- material selections
- floor-plan revisions
- vendor changes
- final handover package
- social post drafts

Approval states:

- `draft`
- `pending_client`
- `pending_internal`
- `changes_requested`
- `approved`
- `rejected`

## Reliability rules

- use provider event IDs for dedupe
- save raw webhook payloads before processing
- return `202 Accepted` for async jobs
- never publish socially without explicit approval
- never finalize finance entries below confidence threshold without human confirmation

## KPIs to instrument

- onboarding completion time
- percentage of WhatsApp media auto-categorized correctly
- OCR auto-accept rate
- approval turnaround time
- spend variance versus budget
- final handover generated per completed project
- social post conversion to leads

