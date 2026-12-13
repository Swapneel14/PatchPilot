
import { useState } from "react";
import {
    Sparkles,
    RotateCcw,
    Play,
    FileCode2
} from "lucide-react";

import AnalysisCriteria from "./AnalysisCriteria";
import AnalysisDepthSelector from "./AnalysisDepthSelector";
import CodeEditor from "../../../components/editor/CodeEditor";
import LanguageSelector from "../../../components/editor/LanguageSelector";

const DEFAULT_CRITERIA = [
    "readability",
    "naming",
    "maintainability",
    "modularity",
    "duplication",
    "code_smells",
    "best_practices",
    "documentation"
];

const LANGUAGE_EXTENSIONS = {
    Java: "java",
    Python: "py",
    "C++": "cpp",
    C: "c",
    JavaScript: "js",
    TypeScript: "ts",
    Go: "go",
    Rust: "rs"
};

function AnalyseInput({ onAnalyze, loading, onReset }) {

    const [code, setCode] = useState("");
    const [filename, setFilename] = useState("Main.java");
    const [language, setLanguage] = useState("Java");

    const [analysisDepth, setAnalysisDepth] = useState("standard");
    const [criteria, setCriteria] = useState(DEFAULT_CRITERIA);

    const [customInstructions, setCustomInstructions] = useState("");

    // Handle language selection
    const handleLanguageChange = (newLanguage) => {
        setLanguage(newLanguage);

        const extension = LANGUAGE_EXTENSIONS[newLanguage] || "txt";

        setFilename(`Main.${extension}`);
    };

    // Submit analysis
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!code.trim() || criteria.length === 0) return;

        onAnalyze({
            code,
            filename,
            language,
            criteria,
            analysis_depth: analysisDepth,
            custom_instructions: customInstructions.trim() || null
        });
    };

    // Reset all inputs
    const handleReset = () => {
        setCode("");
        setFilename("Main.java");
        setLanguage("Java");
        setAnalysisDepth("standard");
        setCriteria(DEFAULT_CRITERIA);
        setCustomInstructions("");

        onReset();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">

                {/* CODE EDITOR */}

                <div className="min-w-0 space-y-3">

                    <div className="flex items-center justify-between">

                        <div>
                            <h2 className="text-sm font-semibold text-white">
                                Source Code
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                Submit your code for quality analysis.
                            </p>
                        </div>

                        <FileCode2 size={18} className="text-blue-400" />

                    </div>

                    {/* FILENAME AND LANGUAGE */}

                    <div className="flex items-center justify-between gap-3">

                        <input
                            value={filename}
                            onChange={(e) => setFilename(e.target.value)}
                            placeholder="Filename"
                            className="w-full max-w-56 rounded-lg border border-white/[0.08] bg-[#0B101B] px-3 py-2 text-xs text-slate-300 outline-none focus:border-blue-500/50"
                        />

                        <LanguageSelector
                            language={language}
                            setLanguage={handleLanguageChange}
                        />

                    </div>

                    {/* EDITOR */}

                    <CodeEditor
                        code={code}
                        setCode={setCode}
                        language={language}
                        filename={filename}
                    />

                </div>

                {/* CONFIGURATION */}

                <div className="min-w-0 space-y-4">

                    <div className="rounded-2xl border border-white/[0.07] bg-[#0D1320] p-4">

                        <div className="mb-4 flex items-center gap-2">
                            <Sparkles size={17} className="text-blue-400" />

                            <h2 className="text-sm font-semibold text-white">
                                Review Configuration
                            </h2>
                        </div>

                        <AnalysisCriteria
                            selected={criteria}
                            onChange={setCriteria}
                        />

                    </div>

                    {/* ANALYSIS DEPTH */}

                    <div className="rounded-2xl border border-white/[0.07] bg-[#0D1320] p-4">

                        <h3 className="mb-3 text-sm font-semibold text-white">
                            Analysis Depth
                        </h3>

                        <AnalysisDepthSelector
                            value={analysisDepth}
                            onChange={setAnalysisDepth}
                        />

                    </div>

                    {/* CUSTOM INSTRUCTIONS */}

                    <div className="rounded-2xl border border-white/[0.07] bg-[#0D1320] p-4">

                        <h3 className="mb-3 text-sm font-semibold text-white">
                            Additional Instructions
                        </h3>

                        <textarea
                            value={customInstructions}
                            onChange={(e) => setCustomInstructions(e.target.value)}
                            rows={3}
                            placeholder="Example: Focus on readability, naming conventions and maintainability..."
                            className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#090E18] p-3 text-xs leading-relaxed text-slate-300 outline-none placeholder:text-slate-600 focus:border-blue-500/50"
                        />

                    </div>

                    {/* ACTION BUTTONS */}

                    <div className="flex gap-2">

                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] px-4 py-3 text-xs font-semibold text-slate-400 transition hover:bg-white/[0.04] disabled:opacity-50"
                        >
                            <RotateCcw size={14} />
                            Reset
                        </button>

                        <button
                            type="submit"
                            disabled={loading || !code.trim() || criteria.length === 0}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Play size={14} />

                            {loading ? "Analyzing..." : "Analyze Code"}
                        </button>

                    </div>

                </div>

            </div>

        </form>
    );
}

export default AnalyseInput;
