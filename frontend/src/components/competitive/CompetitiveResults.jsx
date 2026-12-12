
import VerdictCard from "./VerdictCard";
import ComplexityCard from "./ComplexityCard";
import CorrectnessAnalysis from "./CorrectnessAnalysis";
import EdgeCaseAnalysis from "./EdgeCaseAnalysis";
import OptimizationSuggestions from "./OptimizationSuggestions";
import OptimizedCode from "./OptimizedCode";

function CompetitiveResults({ result }) {
    if (!result) return null;

    return (
        <div className="space-y-5">

            {/* Report Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        ANALYSIS REPORT
                    </div>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                        Solution Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Detailed evaluation of your competitive programming solution.
                    </p>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2">
                    <span className="text-xs text-slate-400">
                        AI Analysis
                    </span>
                </div>
            </div>

            {/* Main Dashboard */}
            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.15fr_0.85fr]">

                {/* LEFT: Analysis */}
                <div className="min-w-0 space-y-4">

                    {/* Verdict */}
                    <VerdictCard
                        verdict={result.overall_verdict}
                        isCorrect={result.is_correct}
                    />

                    {/* Complexity */}
                    <ComplexityCard
                        timeComplexity={result.time_complexity}
                        spaceComplexity={result.space_complexity}
                    />

                    {/* Correctness */}
                    <CorrectnessAnalysis
                        analysis={result.correctness_analysis}
                    />

                    {/* Edge Cases */}
                    <EdgeCaseAnalysis
                        edgeCases={result.edge_cases}
                    />

                    {/* Optimization */}
                    <OptimizationSuggestions
                        suggestions={result.optimization_suggestions}
                    />

                </div>

                {/* RIGHT: Optimized Code */}
                <div className="min-w-0 xl:sticky xl:top-5">
                    <OptimizedCode
                        code={result.optimized_code}
                    />
                </div>

            </div>
        </div>
    );
}

export default CompetitiveResults;
