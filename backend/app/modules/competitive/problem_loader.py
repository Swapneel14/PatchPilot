from bs4 import BeautifulSoup
import requests

from app.core.exceptions import ProblemLoaderException
from app.utils.codeforces_utils import(
    validate_codeforces_url,
    fetch_codeforces_page,
    extract_problem_text
)


def load_codeforces_problem(url: str):

    # 1. Validate URL
    validate_codeforces_url(url)

    # 2. Fetch webpage
    html = fetch_codeforces_page(url)

    # 3. Parse HTML
    soup = BeautifulSoup(html, "html.parser")

    problem = soup.select_one(".problem-statement")

    if not problem:
        raise ProblemLoaderException(
            "Problem statement not found. The URL may be invalid."
        )

    # 4. Extract metadata
    metadata = {
        "title": extract_problem_text(
            problem, ".header .title"
        ),
        "time_limit": extract_problem_text(
            problem, ".time-limit"
        ),
        "memory_limit": extract_problem_text(
            problem, ".memory-limit"
        ),
        "input_constraints": extract_problem_text(
            problem, ".input-specification"
        ),
        "input_format": extract_problem_text(
            problem, ".input-specification"
        ),
        "output_format": extract_problem_text(
            problem, ".output-specification"
        ),
    }

    statement = problem.get_text("\n", strip=True)

    return {
        "metadata": metadata,
        "statement": statement
    }