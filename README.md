# DesignerOS

DesignerOS is a premium operations platform for interior designers. It turns leads, client communication, media, finance artifacts, approvals, and final handover content into one coordinated system instead of a scattered mix of WhatsApp, Sheets, Drive, and manual follow-up.

This repo is a greenfield starter built around:

- A React/Vite frontend for the luxury marketing site plus operations dashboard shell
- A FastAPI backend for onboarding, webhooks, automations, and integration orchestration
- Documentation that turns the startup idea into a buildable product blueprint
- A hybrid automation model: n8n for external workflow choreography, Python workers for AI and heavy media processing

## Repo Map

- `apps/web`: React frontend shell with premium landing and dashboard-style storytelling
- `apps/api`: FastAPI service skeleton with onboarding, webhook, and integration modules
- `docs/startup-blueprint.md`: product strategy, architecture, risks, and scaling plan
- `docs/api-contract.md`: initial API design and payloads
- `docs/automation-blueprint.md`: event-driven workflow design for onboarding, OCR, media sorting, handover, and reminders

## Product Shape

The product is intentionally designed as a modular monolith for MVP:

- `Core platform`: tenants, users, roles, projects, tasks, approvals, milestones
- `Communication hub`: WhatsApp webhook ingestion, summaries, voice-note transcription, reminders
- `Media intelligence`: folder creation, classification, curation, handover generation, social media packaging
- `Finance`: bill OCR, expense normalization, accounts sheet sync, payment reminder automation
- `Marketplace`: vendors, freelancer designers, quote comparisons, assignments
- `Analytics`: project spend, milestone health, project velocity, campaign attribution

## Important External Constraints

- Google Photos changed after March 31, 2025: the Library API is now centered on app-created content and albums. That means Photos can be part of the experience, but it should not be the system of record for arbitrary user-library management.
- WhatsApp group automation needs a deliberate adapter and fallback path. The platform should support an official API mode when available, plus a manual-assisted mode that still records the final group ID and keeps the onboarding flow reliable.
- Social posting should include an approval gate before final publish. Media generation can be automated, but brand, music, and compliance controls still need oversight.

## Local Dev

1. Copy `.env.example` to `.env`.
2. Start infrastructure with `docker compose up -d`.
3. Run the API from `apps/api` with `uvicorn app.main:app --reload`.
4. Run the frontend from `apps/web` with `pnpm dev`.

## Recommended MVP Stack

- Frontend: React, Vite, TypeScript, Framer Motion
- Backend: FastAPI, PostgreSQL, Redis, background workers
- Automation: n8n for low-code orchestration, Python workers for AI/media
- Hosting: Vercel for web, Railway or Fly.io for API, Neon for Postgres, Upstash for Redis

