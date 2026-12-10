
from backend.app.modules.competitive.compi_analyzer import (
    extract_problem_metadata
)


problem_statement = """
You are given an array \(a\) of \(n\) integers. You can perform the following operation any number of times:

- Choose an element of the array and replace it with any other element of the array.

Determine the minimum number of operations required to make all elements of the array equal.

Input

The first line contains an integer \(t\) (\(1 \leq t \leq 10^4\)) — the number of test cases.

The first line of each test case contains an integer \(n\) (\(1 \leq n \leq 2 \cdot 10^5\)) — the length of the array.

The second line contains \(n\) integers \(a_1,a_2,\ldots,a_n\) (\(1 \leq a_i \leq n\)).

It is guaranteed that the sum of \(n\) over all test cases does not exceed \(2 \cdot 10^5\).

Output

For each test case, print one integer — the minimum number of operations required to make all elements equal.

Example
Input:
4
2
1 2
4
5 5 5 5
3
1 2 3
5
1 2 2 2 3

Output:
1
0
2
2


Constraints and metadata deliberately included:
Metadata	Value
Number of test cases	\(1 \leq t \leq 10^4\)
Array length	\(1 \leq n \leq 2 \cdot 10^5\)
Array elements	\(1 \leq a_i \leq n\)
Sum of array lengths	\(\sum n \leq 2 \cdot 10^5\)
Time limit	1 second
Memory limit	256 MB
"""


metadata = extract_problem_metadata(problem_statement)


print("\n========== PROBLEM METADATA ==========")

print("Title:", metadata.problem_title)

print("\nInput Constraints:")
for constraint in metadata.input_constraints:
    print("-", constraint)

print("\nTime Limit:", metadata.time_limit_seconds, "seconds")
print("Memory Limit:", metadata.memory_limit_mb, "MB")

print("\nInput Format:", metadata.input_format)
print("Output Format:", metadata.output_format)

print("\nImportant Requirements:")
for requirement in metadata.important_requirements:
    print("-", requirement)
