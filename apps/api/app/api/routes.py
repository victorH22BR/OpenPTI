from fastapi import APIRouter, Depends

from app.core.database import check_database

router = APIRouter()


@router.get("/health/live", tags=["health"])
async def liveness() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/health/ready", tags=["health"])
async def readiness(_: bool = Depends(check_database)) -> dict[str, str]:
    return {"status": "ready"}
