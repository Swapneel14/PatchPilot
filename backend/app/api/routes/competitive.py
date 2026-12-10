
from fastapi import APIRouter

router = APIRouter(
    prefix="/competitive",
    tags=["Competitive Mode"]
)


@router.get("/")
async def competitive_home():
    return {
        "message": "Welcome to PatchPilot Competitive Mode",
        "mode": "competitive"
    }
