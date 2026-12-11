from fastapi import Request, status
from fastapi.responses import JSONResponse

from app.core.exceptions import PatchPilotException


async def patchpilot_exception_handler(
    request: Request,
    exc: PatchPilotException
):
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "success": False,
            "error": {
                "type": exc.__class__.__name__,
                "message": exc.message
            }
        }
    )


async def validation_exception_handler(
    request: Request,
    exc
):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "error": {
                "type": "ValidationError",
                "message": "Request validation failed.",
                "details": [ {
                "field": ".".join(str(x) for x in error["loc"]),
                "message": error["msg"],
                "type": error["type"]
                             }
                for error in exc.errors()]
            }
        }
    )


async def general_exception_handler(
    request: Request,
    exc: Exception
):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "error": {
                "type": "InternalServerError",
                "message": "An unexpected error occurred."
            }
        }
    )