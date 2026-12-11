class PatchPilotException(Exception):
    """Base exception for PatchPilot."""

    def __init__(self, message: str):
        self.message = message
        super().__init__(message)


class AnalysisException(PatchPilotException):
    """Raised when code analysis fails."""


class ProblemLoaderException(PatchPilotException):
    """Raised when problem loading fails."""


class ExternalServiceException(PatchPilotException):
    """Raised when an external service fails."""