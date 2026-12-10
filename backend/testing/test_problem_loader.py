
from app.modules.competitive.problem_loader import load_codeforces_problem


url = "https://codeforces.com/problemset/problem/4/B"

try:
    result = load_codeforces_problem(url)

    print("\n========== PROBLEM METADATA ==========")

    for key, value in result["metadata"].items():
        print(f"\n{key}:")
        print(value)

    print("\n========== PROBLEM STATEMENT ==========")
    print(result["statement"])

except Exception as e:
    print("Error:", e)
