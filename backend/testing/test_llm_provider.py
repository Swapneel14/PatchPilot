
from dotenv import load_dotenv

from app.integrations.llm.factory import get_llm_provider


# Load environment variables
load_dotenv()


# Get configured provider
provider = get_llm_provider()


# Initialize LLM
llm = provider.get_model()


# Send a test prompt
response = llm.invoke(
    "Explain what a Python class is in two sentences."
)


print("\nLLM Response:")
print(response.content)
