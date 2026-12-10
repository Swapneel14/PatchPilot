from fastapi import APIRouter

from app.api.routes import (
    analyse,
    competitive,
    debug,
    security,
    project
)

api_router = APIRouter(prefix='/api')

api_router.include_router(analyse.router)
api_router.include_router(competitive.router)
api_router.include_router(debug.router)
api_router.include_router(security.router)
api_router.include_router(project.router)