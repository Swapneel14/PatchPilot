
import logging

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

from app.integrations.llm.factory import get_llm_provider


logger = logging.getLogger(__name__)

# Initialize LLM
llm_provider = get_llm_provider()
llm = llm_provider.get_model()


def analyze_competitive_code(
    request: CompetitiveRequest
) -> CompetitiveResponse:

    problem_data = load_codeforces_problem(
        request.problem_url
    )

    metadata = problem_data["metadata"]
    statement = problem_data["statement"]

    prompt_value = competitive_analysis_prompt.invoke({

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

        "code": request.code,

        "language": request.language,

        "analysis_depth": request.analysis_depth,

        "custom_instructions": (
            request.custom_instructions or "None"
        )
    })

    # Step 1: Get raw model response WITHOUT parser
    response = llm.invoke(prompt_value)

    # Step 2: Inspect response
    content = response.content

    logger.info("COMPETITIVE RAW RESPONSE DIAGNOSTICS")
    logger.info("Content type: %s", type(content).__name__)
    logger.info("Content length: %s", len(content) if isinstance(content, str) else "non-string")
    logger.info("Finish reason: %s", response.response_metadata.get("finish_reason"))
    logger.info("Response metadata: %s", response.response_metadata)
    logger.info("Usage metadata: %s", response.usage_metadata)
    logger.info("Additional kwargs keys: %s", list(response.additional_kwargs.keys()))

    if not content:
        logger.error("Groq returned an empty response content.")
        raise RuntimeError(
            "The LLM returned empty content. Check response metadata."
        )

    # Step 3: Parse separately
    result = parser.invoke(response)

    return result
