
from urllib.parse import urlparse

import requests
from bs4 import BeautifulSoup

from app.core.exceptions import ProblemLoaderException

#For checking if the provided URL Actually belongs to Codeforces
def validate_codeforces_url(url: str):
    """Validate whether the URL belongs to Codeforces."""

    try:
        parsed_url = urlparse(url.strip())
        #returns Scheme,Hostname and Path

        if (
            parsed_url.scheme not in ("http", "https")
            or parsed_url.hostname not in (
                "codeforces.com",
                "www.codeforces.com"
            )
        ):
            raise ProblemLoaderException(
                "Please provide a valid Codeforces problem URL."
            )

    except (ValueError, AttributeError):
        raise ProblemLoaderException("Invalid problem URL.")

#fetches the HTML content of a codeforces page
def fetch_codeforces_page(url: str):
    """Fetch the Codeforces problem webpage."""

    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
        )
    }

    try:
        response = requests.get(
            url,
            headers=headers,
            timeout=15
        )

        response.raise_for_status()

        return response.text

    except requests.exceptions.Timeout:
        raise ProblemLoaderException(
            "Codeforces request timed out. Please try again."
        )

    except requests.exceptions.HTTPError as exc:

        if exc.response is not None and exc.response.status_code == 404:
            raise ProblemLoaderException(
                "The requested Codeforces problem was not found."
            )

        raise ProblemLoaderException(
            "Codeforces returned an HTTP error."
        )

    except requests.exceptions.RequestException:
        raise ProblemLoaderException(
            "Unable to connect to Codeforces. Please check your connection."
        )


def extract_problem_text(soup: BeautifulSoup, selector: str):
    """Extract text from a required problem statement element."""

    element = soup.select_one(selector)

    if not element:
        raise ProblemLoaderException(
            f"Required problem information is missing: {selector}"
        )

    return element.get_text(" ", strip=True)
