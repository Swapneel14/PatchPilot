
from app.schemas.analyse import AnalyseResponse, AnalyseRequest
from app.modules.analyse.prompts import analyse_prompt

from app.integrations.llm.factory import get_llm_provider

from langchain_core.output_parsers import PydanticOutputParser


# Pydantic Output Parser
parser = PydanticOutputParser(
    pydantic_object=AnalyseResponse
)


# Initialize LLM through Provider Abstraction
llm_provider = get_llm_provider()

llm = llm_provider.get_model()


# Analyse Chain
analyse_chain = analyse_prompt | llm | parser


def analyze_code(request: AnalyseRequest) -> AnalyseResponse:

    result = analyse_chain.invoke({
        "language": request.language,
        "filename": request.filename or "Not provided",
        "criteria": ", ".join(request.criteria),
        "analysis_depth": request.analysis_depth,
        "custom_instructions": request.custom_instructions or "None",
        "code": request.code
    })

    return result
