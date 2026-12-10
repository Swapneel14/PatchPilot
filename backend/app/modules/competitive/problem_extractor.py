
from langchain_groq import ChatGroq
from langchain_core.output_parsers import PydanticOutputParser

from app.core.config import settings
from app.schemas.competitive import ProblemMetadata
from app.modules.competitive.prompts import (
    problem_extraction_prompt
)


parser = PydanticOutputParser(
    pydantic_object=ProblemMetadata
)


llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0,
    api_key=settings.GROQ_API_KEY
)


extraction_chain = problem_extraction_prompt | llm | parser


def extract_problem_metadata(
    problem_statement: str
) -> ProblemMetadata:

    result = extraction_chain.invoke({
        "problem_statement": problem_statement
    })

    return result
