from pydantic import BaseModel, Field
from typing import Literal

class CompetitiveRequest(BaseModel):

    code: str = Field(min_length=1)

    language: str = Field(min_length=1)

    problem_url: str = Field(min_length=1)

    analysis_depth: Literal[
        "quick",
        "standard",
        "deep"
    ] = "standard"

    custom_instructions: str | None = None


class ProblemMetadata(BaseModel):
    problem_title: str | None = None

    input_constraints: list[str] = Field(
        default_factory=list
    )

    time_limit_seconds: float | None = None

    memory_limit_mb: float | None = None

    input_format: str | None = None

    output_format: str | None = None

    important_requirements: list[str] = Field(
        default_factory=list
    )


class CompetitiveResponse(BaseModel):

    overall_verdict: str

    is_correct: bool | None = None

    time_complexity: str

    time_complexity_explanation: str

    space_complexity: str

    space_complexity_explanation: str

    edge_cases: list[str] = Field(
        default_factory=list
    )

    correctness_issues: list[str] = Field(
        default_factory=list
    )

    tle_risk: str

    mle_risk: str

    optimization_suggestions: list[str] = Field(
        default_factory=list
    )

    final_recommendations: list[str] = Field(
        default_factory=list
    )

    optimized_code: str | None = None
