from fastapi import APIRouter,Request

from app.schemas.analyse import(
    AnalyseRequest,
    AnalyseResponse
)

from app.modules.analyse.ai_analyzer import (
    analyze_code
)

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

@router.post('/',response_model=AnalyseResponse)
def analyse_code_controller(request:AnalyseRequest) -> AnalyseResponse:
    # print("request:-" ,request)
    return analyze_code(request)



#Testing Routes:-
@router.post("/debug-body")
async def debug_body(request: Request):
    print("CONTENT TYPE:", request.headers.get("content-type"))
    print("RAW BODY:", await request.body())

    return {
        "content_type": request.headers.get("content-type"),
        "body": (await request.body()).decode("utf-8")
    }