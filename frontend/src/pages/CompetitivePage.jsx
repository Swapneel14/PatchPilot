
import { useEffect, useRef } from "react";

import useCompetitiveAnalysis from "../modules/competitive/hooks/useCompetitiveAnalysis";

import CompetitiveInput from "../components/competitive/CompetitiveInput";
import CompetitiveResults from "../components/competitive/CompetitiveResults";

function CompetitivePage() {

    const {
        result,
        loading,
        error,
        analyzeCode,
        resetAnalysis
    } = useCompetitiveAnalysis();

    const responseRef = useRef(null);

    const handleAnalysis = async (formData) => {
        await analyzeCode(formData);
    };

    // Automatically scroll to the response section
    useEffect(() => {
        if (loading || result || error) {
            responseRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }, [loading, result, error]);

    return (
        <div className="min-h-screen bg-[#080B12] text-slate-200">

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
                <div className="absolute top-1/2 -right-40 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
            </div>

            <main className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">

                {/* Page Header */}
                <header className="mb-10">

                    <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
                        <span className="h-2 w-2 rounded-full bg-blue-400" />
                        PATCHPILOT
                        <span className="text-slate-600">/</span>
                        COMPETITIVE MODE
                    </div>

                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                                Competitive Code
                                <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    Analysis
                                </span>
                            </h1>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                                Analyze your competitive programming solutions
                                for correctness, time complexity, space complexity,
                                edge cases and optimization opportunities.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 self-start rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 md:self-auto">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                                <span className="text-lg">⌘</span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    Analysis Engine
                                </p>
                                <p className="text-sm font-semibold text-slate-200">
                                    AI Powered
                                </p>
                            </div>
                        </div>

                    </div>
                </header>

                {/* Input Section */}
                <section className="rounded-2xl border border-white/[0.08] bg-[#101521]/90 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">

                    <div className="mb-7 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                            <span className="text-xl">{"</>"}</span>
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Submit Your Solution
                            </h2>
                            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                Configure your problem and submit your code.
                            </p>
                        </div>
                    </div>

                    <CompetitiveInput
                        onSubmit={handleAnalysis}
                        loading={loading}
                        onReset={resetAnalysis}
                    />

                </section>

                {/* Response Section Anchor */}
                <div
                    ref={responseRef}
                    className="scroll-mt-8"
                >

                    {/* Error Message */}
                    {error && (
                        <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/[0.07] p-5">

                            <div className="flex items-center gap-3">
                                <span className="text-red-400">⚠</span>

                                <h3 className="font-semibold text-red-400">
                                    Analysis Failed
                                </h3>
                            </div>

                            <p className="mt-2 text-sm leading-6 text-red-300/80">
                                {error}
                            </p>

                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] px-5 py-14">

                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-400" />

                            <h3 className="mt-5 text-lg font-semibold text-white">
                                Analyzing Your Solution
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Evaluating correctness, complexity and edge cases...
                            </p>

                        </div>
                    )}

                    {/* Results */}
                    {result && !loading && (
                        <section className="mt-12">

                            <div className="mb-7">
                                <span className="text-xs font-semibold tracking-[0.2em] text-emerald-400">
                                    ANALYSIS REPORT
                                </span>

                                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                    Your Analysis Results
                                </h2>

                                <p className="mt-2 text-sm text-slate-400">
                                    Here's the detailed evaluation of your submitted solution.
                                </p>
                            </div>

                            <CompetitiveResults result={result} />

                        </section>
                    )}

                    {/* Empty State */}
                    {!result && !loading && !error && (
                        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 px-5 py-12 text-center">

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] text-2xl text-slate-500">
                                {"</>"}
                            </div>

                            <h3 className="text-base font-semibold text-slate-300">
                                Waiting for Your Solution
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                                Submit a Codeforces problem URL and your code.
                                Your detailed analysis report will appear here.
                            </p>

                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}

export default CompetitivePage;
