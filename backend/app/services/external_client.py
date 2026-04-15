import asyncio
import logging

import httpx

logger = logging.getLogger("app.external")


async def fetch_external_status(url: str, retries: int = 3, timeout_seconds: int = 3) -> dict:
    # Demonstrates timeout + retry behavior for unreliable external APIs.
    for attempt in range(1, retries + 1):
        try:
            async with httpx.AsyncClient(timeout=timeout_seconds) as client:
                response = await client.get(url)
                response.raise_for_status()
                return {
                    "attempt": attempt,
                    "status_code": response.status_code,
                    "url": str(response.url),
                }
        except (httpx.TimeoutException, httpx.HTTPError) as exc:
            logger.warning(
                "external_call_failed",
                extra={"attempt": attempt, "error": str(exc)},
            )
            if attempt == retries:
                raise
            await asyncio.sleep(0.3 * attempt)
