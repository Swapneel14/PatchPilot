
import requests

url = "https://codeforces.com/problemset/problem/4/A"

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

response = requests.get(
    url,
    headers=headers,
    timeout=15
)

print("Status:", response.status_code)
print("Final URL:", response.url)
print("Content Type:", response.headers.get("Content-Type"))
print("\nResponse Preview:\n")
print(response.text[:2000])
