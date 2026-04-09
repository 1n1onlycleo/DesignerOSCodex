# DesignerOS Startup Blueprint

## 1. Product Thesis

Interior design studios lose margin and client trust in the same places:

- onboarding happens in scattered forms, notes, and chats
- project communication lives inside WhatsApp with no structured memory
- bills and approvals are buried in media threads
- handover assets never become reusable brand content
- designers spend senior time on follow-up instead of design quality

DesignerOS solves that by acting as the operating system between designer, client, vendor, and final marketing output.

## 2. Product Positioning

DesignerOS is not just a project tracker. It is a premium client-experience engine plus an operations backbone.

### Core promise

- To the client: clarity, confidence, premium service
- To the designer: fewer coordination hours, better visibility, stronger brand output
- To the vendor: cleaner instructions, fewer delays, faster approvals

### What makes it different

- WhatsApp-native operational capture
- AI-assisted media and accounting automation
- handover-to-marketing loop built in
- marketplace and freelancer network layered onto project execution

## 3. Recommended Architecture

Use a modular monolith first, not microservices.

Why:

- the workflows are deeply connected
- the business model is still evolving
- a single deployable backend simplifies auth, tenancy, permissions, and audit logging
- background work can still be separated through queues and workers

### System context

```mermaid
flowchart LR
    A["Client / Designer / Vendor"] --> B["React Web App (Vercel)"]
    A --> C["WhatsApp"]
    B --> D["FastAPI Core API"]
    C --> D
    D --> E["PostgreSQL"]
    D --> F["Redis / Queue"]
    D --> G["n8n Orchestrations"]
    D --> H["Google Sheets / Drive / Photos"]
    D --> I["Meta APIs: WhatsApp / Instagram / Facebook"]
    D --> J["AI Workers: OCR / Summary / Classification / PDF / Reels"]
    J --> K["Object Storage / Media Cache"]
    D --> L["Analytics / Audit Logs"]
```

### Core modules

| Module | Responsibility | Notes |
| --- | --- | --- |
| Identity and tenancy | users, roles, studios, invitations, auth | multi-tenant from day one |
| CRM and onboarding | leads, project creation, intake forms, assignment | first moment of automation |
| Project ops | milestones, tasks, approvals, dependencies, notes | system of record |
| Communication hub | WhatsApp ingestion, summaries, reminders, voice-to-text | must be event-driven |
| Media library | file registry, folders, albums, AI tags, curation | Drive and Photos adapters |
| Finance ops | OCR, ledger, payment reminders, vendor bills | accounts sheet plus DB ledger |
| Design intelligence | floor plan processing, review loops, versioning | keep human review mandatory |
| Handover studio | portfolio PDF, captions, delivery kit | premium output layer |
| Social publishing | reel packaging, caption drafts, approval, publishing | approval gate required |
| Marketplace | vendors, freelancers, ratings, quotes | monetization expansion |
| Analytics | spend, velocity, profitability, campaign attribution | dashboard and exports |

## 4. User Journeys

### Client journey

1. Client fills out lead form or is added by a studio admin.
2. Project shell is created, master sheet updated, Drive folder and Photos albums created, and communication lane provisioned.
3. Client receives a welcome summary, milestone roadmap, and document checklist.
4. Floor plans, selections, budgets, and approvals are shared through guided review states.
5. Site photos and spend updates appear in the client dashboard with progress transparency.
6. Final handover package is generated with polished descriptions and assets.
7. Client can refer other leads, leave feedback, and approve portfolio usage.

### Designer journey

1. Designer starts from a lead, not a blank project.
2. The platform provisions structure automatically and tracks setup completion.
3. WhatsApp messages, media, and voice notes are ingested into the project stream.
4. Bills become ledger entries. Photos become organized albums. Chats become summaries.
5. Designer manages approvals, vendors, risks, and milestones from one cockpit.
6. Final project assets are converted into handover collateral and marketing content.

### Vendor and freelancer journey

1. Vendor profile exists in a searchable marketplace with categories, service areas, and ratings.
2. Project manager invites vendor to quote or execute a task.
3. Vendor receives scope, timeline, references, and upload instructions.
4. Vendor submits quote, progress media, and bills through structured inputs.
5. System tracks approval, payment status, and performance score.

## 5. Data Model

Use PostgreSQL as the system of record.

### Core entities

- `tenants`
- `users`
- `memberships`
- `projects`
- `project_contacts`
- `milestones`
- `tasks`
- `approvals`
- `whatsapp_threads`
- `messages`
- `media_items`
- `documents`
- `finance_entries`
- `vendors`
- `vendor_quotes`
- `social_assets`
- `social_publish_jobs`
- `workflow_runs`
- `integration_accounts`
- `audit_logs`

### Important modeling decisions

- store every external record with both internal ID and provider ID
- keep a full audit trail for approval and finance changes
- make media classification reversible with human override
- use soft deletes and event logs rather than destructive updates

## 6. Event-Driven Workflow Design

Every meaningful action should produce a domain event.

### Priority events

- `lead.submitted`
- `project.onboarding.requested`
- `project.onboarding.completed`
- `whatsapp.message.received`
- `whatsapp.media.received`
- `finance.bill.detected`
- `media.classification.completed`
- `approval.requested`
- `approval.resolved`
- `handover.package.requested`
- `handover.package.completed`
- `social.publish.requested`
- `social.publish.completed`
- `reminder.payment.due`

### Why this matters

- retries become safe
- integrations stay decoupled
- n8n flows can subscribe without owning business state
- analytics becomes easier because every stage transition is measurable

## 7. Critical Review: Risks, Bottlenecks, and Alternatives

| Risk | Impact | Mitigation |
| --- | --- | --- |
| WhatsApp group automation may be gated, limited, or operationally brittle | breaks a mandatory onboarding promise | ship an adapter with two modes: official API mode and assisted manual mode that still records the final group ID |
| Google Photos API changed on March 31, 2025 and now focuses on app-created content only | full-library assumptions will fail | keep PostgreSQL plus Drive as the source of truth and treat Photos as an app-created presentation layer |
| OCR from casual bill images is noisy | ledger errors hurt trust fast | combine OCR with confidence scoring, vendor normalization, and human confirmation for low-confidence entries |
| Automatic floor-plan-to-3D generation can overpromise | weak outputs can damage premium positioning | make designer review mandatory and market it as assisted concept generation, not autonomous final design |
| Social auto-posting can create brand or compliance mistakes | public-facing errors | add approval state, reusable brand templates, and explicit designer sign-off |
| API quotas and webhook duplicates | duplicate tasks, files, or bills | use idempotency keys, event signatures, and dedupe hashes |
| Overusing Google Sheets as the real database | scaling pain and data integrity issues | Sheets should be a customer-facing mirror, not the canonical data store |

## 8. Integration Decisions

### WhatsApp

- Preferred: official Meta adapter with webhooks, templates, media retrieval, and group support only if enabled for the account
- Fallback: assisted group creation flow with designer confirmation and later sync of group ID
- Do not build the SaaS core around unofficial WhatsApp automation libraries

### Google Sheets

- Use as a familiar mirror and export surface
- Append master lead/project rows automatically
- Create a project-specific accounts sheet for finance operations

### Google Drive

- Create a client folder as part of onboarding
- Store generated PDFs, curated exports, and structured project deliverables
- Use Drive links in the sheet and dashboard

### Google Photos

- Only create and manage app-created albums
- Use it for curated presentation and client convenience, not unrestricted library control

### Instagram and Facebook

- Use publishing adapters only after the designer approves caption, cover, and final media
- Keep post scheduling and publishing jobs asynchronous

## 9. Automation Ownership Split

### n8n should own

- webhook-to-workflow fan-out
- simple Google Sheets syncs
- reminders and timed follow-ups
- no-code approval notification flows
- lightweight CRM or analytics sync jobs

### Python workers should own

- OCR normalization
- voice-note transcription
- chat summarization
- image classification
- floor-plan analysis
- PDF layout generation
- reel assembly and media transcoding

## 10. MVP Delivery Plan

### Phase 1: Operational core

- auth, roles, tenants
- lead form and project onboarding
- Google Sheets, Drive, and WhatsApp webhook foundations
- dashboard for project list, tasks, files, milestones

### Phase 2: Finance and media intelligence

- bill OCR pipeline
- media ingestion and classification
- accounts sheet sync
- approval workflows and reminders

### Phase 3: Handover and growth loop

- portfolio PDF generation
- social post draft creation
- reel pipeline with approval
- referral and testimonial capture

### Phase 4: Marketplace and network effects

- vendor and freelancer onboarding
- quote comparison
- vendor performance scoring
- discovery and matching

## 11. Deployment Plan

### Frontend

- deploy React app to Vercel
- use environment-based API URLs
- connect Vercel Analytics if desired

### Backend

- deploy FastAPI to Railway, Fly.io, or Render for POC
- use Docker deploy for consistency
- store secrets in provider-managed environment variables

### Data and queue

- Neon Postgres for low-cost managed Postgres
- Upstash Redis for queue, caching, and rate-limiting
- object storage for generated media artifacts if Drive becomes too limiting

### Observability

- Sentry for frontend and backend errors
- structured logs for every workflow run
- audit log table for approvals and finance changes

## 12. Security and Compliance

- tenant-scoped access control everywhere
- signed webhook verification for Meta integrations
- least-privilege Google scopes
- encrypted storage for tokens and refresh tokens
- role-based approval permissions for finance and publishing actions
- PII minimization in AI prompts and logs

## 13. SaaS Scaling Strategy

### Multi-tenant model

- single database with tenant ID on every business table for MVP
- row-level tenancy in application code first
- graduate to row-level security or database-per-tenant only for enterprise tiers

### Subscription model

- Starter: project ops + onboarding + sheets sync
- Pro: AI summaries, OCR, approvals, handover studio
- Studio Plus: marketplace, social publishing, analytics, white-label client portal

### Performance priorities

- webhook ingestion must be fast and asynchronous
- media processing must be queue-based
- dashboard queries need precomputed summaries
- large media should use signed URLs and CDN delivery

## 14. Recommended Founder Decisions

Choose these three non-negotiables early:

1. The database is the source of truth, not Sheets.
2. Human review remains mandatory for finance, design outputs, and public posting.
3. WhatsApp onboarding must have a graceful assisted fallback from day one.

## 15. Official References Used

- Google Photos update notice: [developers.google.com/photos/support/updates](https://developers.google.com/photos/support/updates)
- Google Drive folder creation guide: [developers.google.com/workspace/drive/api/guides/folder](https://developers.google.com/workspace/drive/api/guides/folder)
- Google Sheets values guide: [developers.google.com/workspace/sheets/api/guides/values](https://developers.google.com/workspace/sheets/api/guides/values)
- Google Cloud Vision OCR guide: [docs.cloud.google.com/vision/docs/ocr](https://docs.cloud.google.com/vision/docs/ocr)

