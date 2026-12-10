from langchain_groq import ChatGroq

from app.core.config import settings

from app.schemas.competitive import (
    CompetitiveRequest,
    CompetitiveResponse
)

from app.modules.competitive.problem_loader import (
    load_codeforces_problem
)

from app.modules.competitive.prompts import (
    competitive_analysis_prompt,
    parser
)

#LLM
llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0,
    api_key=settings.GROQ_API_KEY
)

analysis_chain = (
    competitive_analysis_prompt
    | llm
    | parser
)


def analyze_competitive_code(request:CompetitiveRequest)->CompetitiveResponse:
    problem_data = load_codeforces_problem(
        request.problem_url
    )

    metadata = problem_data["metadata"]
    statement = problem_data["statement"]

    result = analysis_chain.invoke({

        "problem_title": metadata.get(
            "title", "Not available"
        ),

        "problem_statement": statement,

        "input_constraints": metadata.get(
            "input_constraints", "Not available"
        ),

        "time_limit": metadata.get(
            "time_limit", "Not available"
        ),

        "memory_limit": metadata.get(
            "memory_limit", "Not available"
        ),

        "input_format": metadata.get(
            "input_format", "Not available"
        ),

        "output_format": metadata.get(
            "output_format", "Not available"
        ),

        # User's submitted code
        "code": request.code,

        "language": request.language,

        # User's analysis preferences
        "analysis_depth": request.analysis_depth,

        "custom_instructions": (
            request.custom_instructions or "None"
        )
    })

    return result
