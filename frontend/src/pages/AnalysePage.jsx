
import { useEffect, useRef } from "react";
import {
    Code2,
    Sparkles,
    ShieldCheck,
    Activity,
    Terminal,
    CircleAlert,
    LoaderCircle,
    ScanSearch
} from "lucide-react";

import useAnalyse from "../modules/analyse/hooks/useAnalyse";

import AnalyseInput from "../modules/analyse/components/AnalysisInput";
import AnalyseResults from "../modules/analyse/components/AnalysisResults";

function AnalysePage() {

    const {
        result,
        loading,
        error,
        analyze,
        resetAnalysis
    } = useAnalyse();

    const responseRef = useRef(null);

    useEffect(() => {
        if (loading || result || error) {
            responseRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }, [loading, result, error]);

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#070B14] text-white">

            {/* BACKGROUND EFFECTS */}

            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-blue-600/[0.07] blur-[140px]" />

                <div className="absolute -right-40 top-[400px] h-[400px] w-[400px] rounded-full bg-violet-600/[0.06] blur-[140px]" />

                <div
                    className="absolute inset-0 opacity-[0.018]"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(148,163,184,0.5) 1px, transparent 1px)
                        `,
                        backgroundSize: "48px 48px"
                    }}
                />

            </div>


            <main className="relative z-10 mx-auto max-w-[1550px] px-4 py-7 md:px-8 lg:px-10">

                {/* COMPACT TOP BAR */}

                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-violet-500/10 shadow-lg shadow-blue-500/[0.05]">
                            <Code2 size={19} className="text-blue-400" />
                        </div>

                        <div>
                            <p className="text-sm font-bold tracking-wide text-white">
                                PATCHPILOT
                            </p>

                            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                                Analyse Workspace
                            </p>
                        </div>

                    </div>


                    <div className="flex items-center gap-3">

                        <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 sm:flex">

                            <ShieldCheck size={13} className="text-slate-500" />

                            <span className="text-[10px] text-slate-400">
                                AI Code Quality Review
                            </span>

                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5">

                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                            </span>

                            <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                                Engine Ready
                            </span>

                        </div>

                    </div>

                </div>


                {/* WORKSPACE HEADER */}

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                    <div className="flex items-center gap-3">

                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/15 bg-blue-500/[0.08]">
                            <Terminal size={15} className="text-blue-400" />
                        </div>

                        <div>
                            <h1 className="text-base font-bold tracking-tight text-white">
                                Code Analysis
                            </h1>

                            <p className="mt-0.5 text-[11px] text-slate-500">
                                Configure your review and inspect code quality.
                            </p>
                        </div>

                    </div>


                    <div className="flex items-center gap-2">

                        <span className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[10px] text-slate-400">
                            Single-file analysis
                        </span>

                        <span className="rounded-md border border-blue-400/15 bg-blue-500/[0.06] px-2.5 py-1.5 text-[10px] font-medium text-blue-400">
                            <span className="flex items-center gap-1.5">
                                <Sparkles size={11} />
                                AI Powered
                            </span>
                        </span>

                    </div>

                </div>


                {/* INPUT WORKSPACE */}

                <section className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B111D]/90 p-3 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-5">

                    {/* TOP ACCENT */}

                    <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

                    <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] px-1 pb-3">

                        <div className="flex items-center gap-2">

                            <Activity size={14} className="text-blue-400" />

                            <span className="text-xs font-semibold text-slate-200">
                                Review Configuration
                            </span>

                        </div>

                        <span className="hidden text-[10px] text-slate-600 sm:block">
                            Configure · Analyze · Improve
                        </span>

                    </div>


                    <AnalyseInput
                        onAnalyze={analyze}
                        loading={loading}
                        onReset={resetAnalysis}
                    />

                </section>


                {/* RESPONSE SECTION */}

                <div ref={responseRef} className="scroll-mt-8">

                    {(loading || result || error) && (
                        <div className="my-8 flex items-center gap-3">

                            <div className="h-5 w-1 rounded-full bg-blue-500" />

                            <h2 className="text-base font-bold text-white">
                                Analysis Report
                            </h2>

                            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                                AI Generated
                            </span>

                        </div>
                    )}


                    {/* ERROR STATE */}

                    {error && (
                        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4">

                            <CircleAlert size={18} className="mt-0.5 shrink-0 text-red-400" />

                            <div>
                                <p className="text-sm font-semibold text-red-300">
                                    Analysis Failed
                                </p>

                                <p className="mt-1 text-xs leading-relaxed text-red-300/70">
                                    {error}
                                </p>
                            </div>

                        </div>
                    )}


                    {/* LOADING STATE */}

                    {loading && (
                        <div className="overflow-hidden rounded-2xl border border-blue-500/20 bg-[#0D1422]">

                            <div className="h-1 w-full bg-blue-500/10">
                                <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                            </div>

                            <div className="flex items-center gap-4 p-5">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
                                    <LoaderCircle size={20} className="animate-spin text-blue-400" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        Analyzing your code
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Evaluating selected quality criteria and identifying improvements...
                                    </p>
                                </div>

                            </div>

                        </div>
                    )}


                    {/* RESULT */}

                    {result && !loading && (
                        <AnalyseResults result={result} />
                    )}


                    {/* INITIAL EMPTY STATE */}

                    {!result && !loading && !error && (
                        <div className="mt-6 overflow-hidden rounded-2xl border border-dashed border-white/[0.09] bg-[#0B111D]/60">

                            <div className="flex flex-col items-center px-5 py-10 text-center">

                                <div className="relative mb-4">

                                    <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-xl" />

                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-violet-500/10">
                                        <ScanSearch size={23} className="text-blue-400" />
                                    </div>

                                </div>

                                <h3 className="text-sm font-semibold text-slate-200">
                                    Ready for code review
                                </h3>

                                <p className="mt-2 max-w-md text-xs leading-6 text-slate-500">
                                    Submit your source code and select the criteria
                                    you want to evaluate. Your structured analysis
                                    report will appear here.
                                </p>

                            </div>

                            <div className="grid grid-cols-3 border-t border-white/[0.06]">

                                {[
                                    { label: "Readability", icon: Code2 },
                                    { label: "Maintainability", icon: ShieldCheck },
                                    { label: "Best Practices", icon: Activity }
                                ].map((item) => {

                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="flex items-center justify-center gap-2 px-2 py-3"
                                        >
                                            <Icon size={12} className="text-slate-600" />

                                            <span className="text-[9px] font-medium text-slate-500 sm:text-[10px]">
                                                {item.label}
                                            </span>
                                        </div>
                                    );
                                })}

                            </div>

                        </div>
                    )}

                </div>


                {/* FOOTER */}

                <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">

                    <p className="text-[9px] font-medium tracking-[0.12em] text-slate-600">
                        PATCHPILOT · ANALYSE MODE
                    </p>

                    <div className="flex items-center gap-2 text-[10px] text-slate-600">
                        <ShieldCheck size={12} />
                        AI-assisted code quality evaluation
                    </div>

                </footer>

            </main>

        </div>
    );
}

export default AnalysePage;
