from abc import ABC,abstractmethod
from langchain_core.language_models.chat_models import BaseChatModel

class LLMProvider(ABC):
    @abstractmethod
    def get_model(self) -> BaseChatModel:
        """
        Returns  a Langchain Chat Model
        """
        pass
import os

from app.integrations.llm.base import LLMProvider
from app.integrations.llm.groq_provider import GroqProvider


def get_llm_provider() -> LLMProvider:

    provider_name = os.getenv(
        "LLM_PROVIDER",
        "groq"
    ).lower()

    if provider_name == "groq":
        return GroqProvider()

    raise ValueError(
        f"Unsupported LLM provider: {provider_name}"
    )
