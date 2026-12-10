
from fastapi import APIRouter

router = APIRouter(
    prefix="/debug",
    tags=["Debug Mode"]
)


@router.get("/")
async def debug_home():
    return {
        "message": "Welcome to PatchPilot Debug Mode",
        "mode": "debug"
    }
