from fastapi import APIRouter, HTTPException

from app.core.config import get_settings
from app.services.external_client import fetch_external_status

router = APIRouter(prefix="/health", tags=["health"])


@router.get("/external")
async def check_external_api():
    settings = get_settings()
    try:
        result = await fetch_external_status(settings.external_api_url)
        return {"ok": True, "external": result}
    except Exception:
        raise HTTPException(status_code=503, detail="External service is unavailable")
