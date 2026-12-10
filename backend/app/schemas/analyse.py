from pydantic import BaseModel,Field
from typing import Literal

class AnalyseRequest(BaseModel):
    code:str = Field(
        min_length=1,
        description="Source Code submitted for analysis"
    )

    language:str = Field(
        min_length=1,
        description="Programming Language of the submitted code"
    )

    filename:str|None = Field(
        default=None,
        description="Optional Filename of the submitted code"
    )

    criteria: list[
        Literal[
            "readability",
            "naming",
            "maintainability",
            "modularity",
            "duplication",
            "code_smells",
            "best_practices",
            "documentation"
        ]
    ] = Field(
        default=[
            "readability",
            "naming",
            "maintainability",
            "modularity",
            "duplication",
            "code_smells",
            "best_practices",
            "documentation"
        ],
        description="Code quality aspects to evaluate"
    )

    analysis_depth: Literal["quick", "standard", "deep"] = "standard"

    custom_instructions: str | None = None


#Response Models:-

class CategoryScore(BaseModel):
    category:str
    score:float = Field(ge=0,le=10)
    explanation:str

class Finding(BaseModel):
    id: str
    title: str
    category: str
    severity: Literal["critical", "high", "medium", "low", "info"]
    line_start: int | None = None
    line_end: int | None = None
    description: str
    impact: str
    suggestion: str

class PositiveObservation(BaseModel):
    title: str
    description: str
    line_start: int | None = None
    line_end: int | None = None

class Recommendation(BaseModel):
    id: str
    title: str
    priority: Literal["high", "medium", "low"]
    description: str

class ImprovedCode(BaseModel):
    available: bool
    language: str
    content: str | None = None
    changes: list[str] = Field(default_factory=list)

class AnalyseSummary(BaseModel):
    overview: str
    strengths: list[str]
    weaknesses: list[str]

#Main Response Model:-

class AnalyseResponse(BaseModel):
    overall_score : float = Field(ge= 0,le=10)
    grade: Literal[
        "Excellent",
        "Very Good",
        "Good",
        "Needs Improvement",
        "Poor"
    ]

    category_scores: list[CategoryScore]
    summary: AnalyseSummary
    findings: list[Finding]
    positive_observations: list[PositiveObservation]
    recommendations: list[Recommendation]
    improved_code: ImprovedCode