
from langchain_groq import ChatGroq
from app.core.config import settings
from app.schemas.analyse import AnalyseResponse,AnalyseRequest
from app.modules.analyse.prompts import analyse_prompt
from langchain_core.output_parsers import PydanticOutputParser

parser = PydanticOutputParser(
    pydantic_object=AnalyseResponse
)

llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0,
    api_key=settings.GROQ_API_KEY
)

# structured_llm = llm.with_structured_output(AnalyseResponse)

analyse_chain = analyse_prompt | llm | parser

def analyze_code (request : AnalyseRequest)->AnalyseResponse:

    result = analyse_chain.invoke({
        "language": request.language,
        "filename": request.filename or "Not provided",
        "criteria": ", ".join(request.criteria),
        "analysis_depth": request.analysis_depth,
        "custom_instructions": request.custom_instructions or "None",
        "code": request.code
    })

    return result