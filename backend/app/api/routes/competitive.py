
from fastapi import APIRouter
from app.schemas.competitive import(
    CompetitiveRequest,
    CompetitiveResponse
)

from app.modules.competitive.compi_analyzer import (
   analyze_competitive_code
)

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

@router.post("/",response_model=CompetitiveResponse)
def competitive_analysis_controller(request:CompetitiveRequest) -> CompetitiveResponse:
    return analyze_competitive_code(request)
