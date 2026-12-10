
from fastapi import FastAPI
from app.core.config import settings
from app.api.router import api_router

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI-Powered Code Review and Analysis Platform",
    debug=settings.DEBUG
)

app.include_router(api_router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to PatchPilot API",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }
