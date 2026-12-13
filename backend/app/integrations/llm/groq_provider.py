
import os

from langchain_groq import ChatGroq
from langchain_core.language_models.chat_models import BaseChatModel

from app.integrations.llm.base import LLMProvider


class GroqProvider(LLMProvider):

    def __init__(self):
        self.api_key = os.getenv("GROQ_API_KEY")

        self.model_name = os.getenv(
            "GROQ_MODEL",
            "openai/gpt-oss-120b"
        )

    def get_model(self) -> BaseChatModel:

        if not self.api_key:
            raise ValueError(
                "GROQ_API_KEY is not configured."
            )

        return ChatGroq(
            model=self.model_name,
            api_key=self.api_key,
            temperature=0,
            reasoning_effort="low",
            max_tokens=8192
        )
