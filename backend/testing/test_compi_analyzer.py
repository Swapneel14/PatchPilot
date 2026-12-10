
from app.schemas.competitive import CompetitiveRequest

from app.modules.competitive.compi_analyzer import (
    analyze_competitive_code
)


# -----------------------------------------
# TEST INPUT
# -----------------------------------------

request = CompetitiveRequest(
    code="""
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int w = sc.nextInt();
        if (w > 2 && w % 2 == 0) {
            System.out.println("YES");
        } else {
            System.out.println("NO");
        }
        sc.close();
    }
}
""",

    language="Java",

    problem_url="https://codeforces.com/problemset/problem/4/A",

    analysis_depth="deep",

    custom_instructions=(
        "Focus on time complexity, space complexity, "
        "and possible edge cases."
    )
)


# -----------------------------------------
# FORMAT ANALYSIS OUTPUT
# -----------------------------------------

def print_analysis(response):

    print("\n" + "=" * 70)
    print("             PATCHPILOT - COMPETITIVE ANALYSIS")
    print("=" * 70)


    # 1. Overall Verdict
    print("\n[1] OVERALL VERDICT")
    print("-" * 70)

    print(response.overall_verdict)


    # 2. Correctness
    print("\n[2] CORRECTNESS ANALYSIS")
    print("-" * 70)

    if response.is_correct is True:
        print("Status: CORRECT")

    elif response.is_correct is False:
        print("Status: INCORRECT")

    else:
        print("Status: UNABLE TO DETERMINE")

    if response.correctness_issues:

        print("\nDetected Issues:")

        for issue in response.correctness_issues:
            print(f"  - {issue}")

    else:
        print("\nNo specific correctness issues reported.")


    # 3. Time Complexity
    print("\n[3] TIME COMPLEXITY")
    print("-" * 70)

    print(f"Complexity: {response.time_complexity}")

    print("\nExplanation:")
    print(response.time_complexity_explanation)


    # 4. Space Complexity
    print("\n[4] SPACE COMPLEXITY")
    print("-" * 70)

    print(f"Complexity: {response.space_complexity}")

    print("\nExplanation:")
    print(response.space_complexity_explanation)


    # 5. Edge Cases
    print("\n[5] EDGE CASES")
    print("-" * 70)

    if response.edge_cases:

        for index, case in enumerate(response.edge_cases, start=1):
            print(f"{index}. {case}")

    else:
        print("No specific edge cases reported.")


    # 6. TLE / MLE Risk
    print("\n[6] TLE / MLE RISK")
    print("-" * 70)

    print(f"TLE Risk: {response.tle_risk}")
    print(f"MLE Risk: {response.mle_risk}")


    # 7. Optimization Suggestions
    print("\n[7] OPTIMIZATION SUGGESTIONS")
    print("-" * 70)

    if response.optimization_suggestions:

        for index, suggestion in enumerate(
            response.optimization_suggestions,
            start=1
        ):
            print(f"{index}. {suggestion}")

    else:
        print("No optimization suggestions.")


    # 8. Final Recommendations
    print("\n[8] FINAL RECOMMENDATIONS")
    print("-" * 70)

    if response.final_recommendations:

        for index, recommendation in enumerate(
            response.final_recommendations,
            start=1
        ):
            print(f"{index}. {recommendation}")

    else:
        print("No additional recommendations.")


    # 9. Optimized Code
    print("\n[9] OPTIMIZED CODE")
    print("-" * 70)

    if response.optimized_code:

        print(response.optimized_code)

    else:
        print("No optimized code suggested.")


    print("\n" + "=" * 70)
    print("                  ANALYSIS COMPLETE")
    print("=" * 70)


# -----------------------------------------
# EXECUTE ANALYSIS
# -----------------------------------------

try:

    print("\nFetching problem and analyzing submitted code...")

    response = analyze_competitive_code(request)

    print_analysis(response)


except Exception as e:

    print("\n" + "=" * 70)
    print("                  ANALYSIS FAILED")
    print("=" * 70)

    print(f"\nError: {e}")
