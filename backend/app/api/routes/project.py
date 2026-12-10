
from fastapi import APIRouter

router = APIRouter(
    prefix="/project",
    tags=["Project Mode"]
)


@router.get("/")
async def project_home():
    return {
        "message": "Welcome to PatchPilot Project Mode",
        "mode": "project"
    }
