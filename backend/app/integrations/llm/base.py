from abc import ABC,abstractmethod
from langchain_core.language_models.chat_models import BaseChatModel

class LLMProvider(ABC):
    @abstractmethod
    def get_model(self) -> BaseChatModel:
        """
        Returns  a Langchain Chat Model
        """
        pass


