
from fastapi import FastAPI,Request
from app.core.config import settings
from app.api.router import api_router
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware

from app.handlers.exception_handlers import (
    patchpilot_exception_handler,
    validation_exception_handler,
    general_exception_handler
)

from app.core.exceptions import PatchPilotException

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI-Powered Code Review and Analysis Platform",
    debug=settings.DEBUG
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://patch-pilot-47ab.vercel.app",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(api_router)


app.add_exception_handler(
    PatchPilotException,
    patchpilot_exception_handler
)

app.add_exception_handler(
    RequestValidationError,
    validation_exception_handler
)

app.add_exception_handler(
    Exception,
    general_exception_handler
)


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
