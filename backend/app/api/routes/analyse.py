from fastapi import APIRouter

router = APIRouter(
    prefix='/analyse',
    tags=['Analyse Mode']
)

@router.get("/")
async def analyse_home():
    return {
        "message":"Welcome to Analyse Home",
        "mode":"analyse"
    }