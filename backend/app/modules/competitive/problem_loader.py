from bs4 import BeautifulSoup
import requests


def load_codeforces_problem(url: str):

    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
        )
    }

    response = requests.get(url, headers=headers, timeout=15)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "html.parser")

    problem = soup.select_one(".problem-statement")

    if not problem:
        raise ValueError("Problem statement not found")

    metadata = {
        "title": problem.select_one(".header .title").get_text(strip=True),
        "time_limit": problem.select_one(".time-limit").get_text(" ", strip=True),
        "memory_limit": problem.select_one(".memory-limit").get_text(" ", strip=True),
        "input_constraints": problem.select_one(".input-specification").get_text(" ", strip=True),
        "input_format": problem.select_one(".input-specification").get_text(" ", strip=True),
        "output_format": problem.select_one(".output-specification").get_text(" ", strip=True),
    }

    statement = problem.get_text("\n", strip=True)

    return {
        "metadata": metadata,
        "statement": statement
    }