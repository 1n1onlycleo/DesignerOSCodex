from typing import Any

from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import PlainTextResponse

from app.core.config import settings
from app.core.events import DomainEvent, event_bus

router = APIRouter(prefix="/webhooks", tags=["webhooks"])


@router.get("/whatsapp", response_class=PlainTextResponse)
def verify_whatsapp_webhook(
    hub_mode: str = Query(alias="hub.mode"),
    hub_challenge: str = Query(alias="hub.challenge"),
    hub_verify_token: str = Query(alias="hub.verify_token"),
) -> str:
    if hub_mode == "subscribe" and hub_verify_token == settings.whatsapp_verify_token:
        return hub_challenge
    raise HTTPException(status_code=403, detail="Invalid webhook verification token.")


@router.post("/whatsapp")
async def receive_whatsapp_webhook(payload: dict[str, Any]) -> dict[str, str]:
    event_bus.publish(DomainEvent(topic="whatsapp.webhook.received", payload=payload))
    return {"status": "accepted"}


@router.post("/n8n/callback")
async def receive_n8n_callback(payload: dict[str, Any]) -> dict[str, str]:
    event_bus.publish(DomainEvent(topic="n8n.callback.received", payload=payload))
    return {"status": "accepted"}

