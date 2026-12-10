
from fastapi import APIRouter

router = APIRouter(
    prefix="/security",
    tags=["Security Mode"]
)


@router.get("/")
async def security_home():
    return {
        "message": "Welcome to PatchPilot Security Mode",
        "mode": "security"
    }
