
import { useState } from "react";
import {
    Code2,
    Copy,
    Check,
    Sparkles,
    FileCode2,
    Maximize2
} from "lucide-react";

function OptimizedCode({ code }) {

    const [copied, setCopied] = useState(false);

    if (!code) return null;

    const codeText = typeof code === "string"
        ? code
        : code.code || "";

    const language = typeof code === "object"
        ? code.language || "java"
        : "java";

    const filename = typeof code === "object"
        ? code.filename || "OptimizedSolution"
        : "OptimizedSolution";

    const lines = codeText.split("\n");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(codeText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error("Unable to copy code:", error);
        }
    };

    const languageLabel = language.toUpperCase();

    return (
        <section className="overflow-hidden rounded-xl border border-blue-500/15 bg-[#090E18] shadow-xl shadow-black/20">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#101725] px-4 py-3">

                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/15 bg-blue-500/10 text-blue-400">
                        <Sparkles size={16} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-100">
                            Optimized Solution
                        </h3>
                        <p className="text-[10px] text-slate-500">
                            AI-improved implementation
                        </p>
                    </div>
                </div>

                <span className="rounded-md border border-blue-500/20 bg-blue-500/[0.08] px-2 py-1 text-[9px] font-bold tracking-wider text-blue-400">
                    OPTIMIZED
                </span>

            </div>

            {/* Editor Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#0C121E] px-3 py-2">

                <div className="flex items-center gap-2">
                    <FileCode2 size={14} className="text-blue-400" />

                    <span className="text-xs font-medium text-slate-300">
                        {filename}
                    </span>

                    <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[9px] font-semibold text-slate-500">
                        {languageLabel}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleCopy}
                    className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold transition-all ${
                        copied
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
                    }`}
                >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    {copied ? "Copied" : "Copy Code"}
                </button>

            </div>

            {/* Code Editor */}
            <div className="relative max-h-[520px] overflow-auto bg-[#090E18]">

                <div className="flex min-w-max py-4 pr-5">

                    {/* Line Numbers */}
                    <div className="sticky left-0 z-10 flex select-none flex-col border-r border-white/[0.05] bg-[#090E18] px-3 text-right font-mono text-[11px] leading-[22px] text-slate-600">
                        {lines.map((_, index) => (
                            <span key={index}>
                                {index + 1}
                            </span>
                        ))}
                    </div>

                    {/* Code */}
                    <pre className="pl-4 font-mono text-[12px] leading-[22px] text-slate-300">
                        <code>{codeText}</code>
                    </pre>

                </div>

            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0C121E] px-3 py-2">

                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                        <Code2 size={12} />
                        {lines.length} Lines
                    </span>

                    <span className="text-[10px] text-slate-600">
                        {languageLabel}
                    </span>
                </div>

                <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AI Generated
                </span>

            </div>

        </section>
    );
}

export default OptimizedCode;
