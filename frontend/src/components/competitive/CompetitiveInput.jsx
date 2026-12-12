
import { useState } from "react";
import CodeEditor from "../editor/CodeEditor";
import AnalysisDepthSelector from "./AnalysisDepthSelector";
import LanguageSelector from "../editor/LanguageSelector";

function CompetitiveInput({ onSubmit, loading, onReset }) {
    const [problemUrl, setProblemUrl] = useState("");
    const [language, setLanguage] = useState("Java");
    const [code, setCode] = useState("");
    const [analysisDepth, setAnalysisDepth] = useState("standard");
    const [customInstructions, setCustomInstructions] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            problem_url: problemUrl,
            language,
            code,
            analysis_depth: analysisDepth,
            custom_instructions: customInstructions.trim() || null
        });
    };

    const handleReset = () => {
        setProblemUrl("");
        setLanguage("Java");
        setCode("");
        setAnalysisDepth("standard");
        setCustomInstructions("");
        onReset();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.65fr_1fr]">

                {/* LEFT: Code Editor */}
                <div className="min-w-0 space-y-3">

                    {/* Language Selection */}
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Programming Language
                            </label>
                        </div>

                        <LanguageSelector
                            language={language}
                            setLanguage={setLanguage}
                        />
                    </div>

                    {/* Editor */}
                    <div>
                        <CodeEditor
                            code={code}
                            setCode={setCode}
                            language={language}
                        />
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{code.split("\n").length} lines</span>
                        <span>4 spaces · Monaco Editor</span>
                    </div>
                </div>

                {/* RIGHT: Configuration */}
                <div className="min-w-0 space-y-5">

                    {/* Problem URL */}
                    <div className="space-y-2">
                        <label
                            htmlFor="problemUrl"
                            className="text-xs font-semibold uppercase tracking-wider text-slate-400"
                        >
                            Codeforces Problem URL
                        </label>

                        <input
                            id="problemUrl"
                            type="url"
                            value={problemUrl}
                            onChange={(e) => setProblemUrl(e.target.value)}
                            placeholder="https://codeforces.com/problemset/problem/4/A"
                            required
                            className="w-full rounded-lg border border-white/10 bg-[#0B101B] px-3 py-2.5 text-sm text-slate-200 outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10 placeholder:text-slate-600"
                        />
                    </div>

                    {/* Analysis Depth */}
                    <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Analysis Depth
                        </label>

                        <AnalysisDepthSelector
                            value={analysisDepth}
                            onChange={setAnalysisDepth}
                        />
                    </div>

                    {/* Custom Instructions */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="customInstructions"
                                className="text-xs font-semibold uppercase tracking-wider text-slate-400"
                            >
                                Custom Instructions
                            </label>
                            <span className="text-[10px] text-slate-500">
                                OPTIONAL
                            </span>
                        </div>

                        <textarea
                            id="customInstructions"
                            rows={4}
                            value={customInstructions}
                            onChange={(e) => setCustomInstructions(e.target.value)}
                            placeholder="Focus on edge cases, complexity, optimization..."
                            className="w-full resize-y rounded-lg border border-white/10 bg-[#0B101B] px-3 py-2.5 text-sm leading-6 text-slate-200 outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10 placeholder:text-slate-600"
                        />
                    </div>

                    {/* Submission Info */}
                    <div className="rounded-lg border border-blue-500/15 bg-blue-500/[0.04] p-3">
                        <div className="flex items-start gap-2">
                            <span className="text-blue-400">✦</span>
                            <div>
                                <p className="text-xs font-semibold text-blue-300">
                                    AI-Powered Analysis
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Your solution will be evaluated for correctness,
                                    complexity and edge cases.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 sm:flex-row">

                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={loading}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-40 sm:w-1/3"
                        >
                            Reset
                        </button>

                        <button
                            type="submit"
                            disabled={loading || !code.trim() || !problemUrl.trim()}
                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            {loading ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    Analyze Solution
                                    <span>→</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default CompetitiveInput;
