
import { useState } from "react";
import {
    Activity,
    Sparkles,
    AlertCircle,
    AlertTriangle,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Copy,
    Check,
    Code2,
    FileCode2,
    Lightbulb,
    ShieldCheck,
    Target,
    TrendingUp,
    Info
} from "lucide-react";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatLabel = (value = "") =>
    value.replaceAll("_", " ").replace(/\b\w/g, char => char.toUpperCase());

const severityStyles = {
    high: "text-red-400 bg-red-500/10 border-red-500/20",
    medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    low: "text-blue-400 bg-blue-500/10 border-blue-500/20"
};

const priorityStyles = {
    high: "text-red-400 bg-red-500/10",
    medium: "text-amber-400 bg-amber-500/10",
    low: "text-blue-400 bg-blue-500/10"
};

// --------------------------------------------------
// Overall Score
// --------------------------------------------------

function OverallScore({ score, grade }) {
    const percentage = Math.max(0, Math.min(100, (score / 10) * 100));

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-4">

            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs font-medium text-slate-400">
                        Overall Score
                    </p>

                    <p className="mt-1 text-[10px] text-slate-600">
                        Code quality evaluation
                    </p>
                </div>

                <Activity size={17} className="text-blue-400" />
            </div>

            <div className="mt-4 flex items-center gap-5">

                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full"
                    style={{
                        background: `conic-gradient(#3B82F6 ${percentage}%, #1E293B ${percentage}%)`
                    }}
                >
                    <div className="flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full bg-[#0D1320]">
                        <span className="text-2xl font-bold text-white">
                            {score ?? "—"}
                        </span>

                        <span className="text-[10px] text-slate-500">
                            / 10
                        </span>
                    </div>
                </div>

                <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                        Current Grade
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-white">
                        {grade || "Not available"}
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-500">
                        Based on selected review criteria
                    </p>
                </div>

            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{ width: `${percentage}%` }}
                />
            </div>

        </div>
    );
}

// --------------------------------------------------
// Category Scores
// --------------------------------------------------

function CategoryScores({ categories = [] }) {

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-4">

            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">
                    Category Scores
                </h3>

                <Target size={16} className="text-blue-400" />
            </div>

            <div className="space-y-3">

                {categories.map((item, index) => {

                    const score = Math.max(0, Math.min(10, item.score ?? 0));

                    return (
                        <div key={`${item.category}-${index}`}>

                            <div className="mb-1.5 flex items-center justify-between gap-3">

                                <span className="text-[11px] text-slate-300">
                                    {formatLabel(item.category)}
                                </span>

                                <span className="text-[11px] font-semibold tabular-nums text-slate-400">
                                    {item.score}/10
                                </span>

                            </div>

                            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                                    style={{ width: `${score * 10}%` }}
                                />
                            </div>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

// --------------------------------------------------
// Individual Finding
// --------------------------------------------------

function FindingCard({ finding }) {

    const [expanded, setExpanded] = useState(false);

    const severity = finding.severity?.toLowerCase() || "low";

    return (
        <div className="rounded-lg border border-white/[0.06] bg-[#111A29] p-3 transition hover:border-white/[0.12]">

            <div className="flex items-start justify-between gap-3">

                <div className="min-w-0">

                    <div className="flex flex-wrap items-center gap-2">

                        <span className="text-[10px] font-semibold text-slate-600">
                            {finding.id}
                        </span>

                        <span className={`rounded-md border px-2 py-0.5 text-[9px] font-semibold uppercase ${severityStyles[severity] || severityStyles.low}`}>
                            {severity}
                        </span>

                        <span className="text-[9px] text-slate-500">
                            {formatLabel(finding.category)}
                        </span>

                    </div>

                    <h4 className="mt-2 text-xs font-semibold leading-relaxed text-slate-200">
                        {finding.title}
                    </h4>

                    <p className="mt-1 text-[10px] text-slate-500">
                        {finding.line_start != null
                            ? `Lines ${finding.line_start}${finding.line_end && finding.line_end !== finding.line_start ? `–${finding.line_end}` : ""}`
                            : "Line information unavailable"}
                    </p>

                </div>

                <button
                    onClick={() => setExpanded(!expanded)}
                    className="shrink-0 rounded-md p-1.5 text-slate-500 hover:bg-white/[0.05] hover:text-white"
                    aria-label={expanded ? "Collapse finding" : "Expand finding"}
                >
                    {expanded
                        ? <ChevronUp size={15} />
                        : <ChevronDown size={15} />
                    }
                </button>

            </div>

            {expanded && (

                <div className="mt-3 space-y-3 border-t border-white/[0.06] pt-3">

                    <div>
                        <p className="mb-1 text-[10px] font-semibold text-slate-400">
                            Description
                        </p>

                        <p className="text-[11px] leading-relaxed text-slate-400">
                            {finding.description}
                        </p>
                    </div>

                    <div>
                        <p className="mb-1 text-[10px] font-semibold text-amber-400">
                            Impact
                        </p>

                        <p className="text-[11px] leading-relaxed text-slate-400">
                            {finding.impact}
                        </p>
                    </div>

                    <div className="rounded-lg border border-emerald-500/10 bg-emerald-500/[0.04] p-3">

                        <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
                            <Lightbulb size={12} />
                            Suggested Fix
                        </p>

                        <p className="text-[11px] leading-relaxed text-slate-300">
                            {finding.suggestion}
                        </p>

                    </div>

                </div>

            )}

        </div>
    );
}

// --------------------------------------------------
// Findings List
// --------------------------------------------------

function FindingsList({ findings = [] }) {

    const highCount = findings.filter(
        item => item.severity?.toLowerCase() === "high"
    ).length;

    return (
        <div className="h-full rounded-xl border border-white/[0.07] bg-[#0D1320] p-4">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

                <div className="flex items-center gap-2">
                    <AlertCircle size={17} className="text-blue-400" />

                    <h3 className="text-sm font-semibold text-white">
                        Code Findings
                    </h3>
                </div>

                <div className="flex items-center gap-2">

                    <span className="rounded-md bg-white/[0.05] px-2 py-1 text-[10px] text-slate-400">
                        {findings.length} Total
                    </span>

                    {highCount > 0 && (
                        <span className="rounded-md bg-red-500/10 px-2 py-1 text-[10px] text-red-400">
                            {highCount} High
                        </span>
                    )}

                </div>

            </div>

            {findings.length === 0 ? (

                <div className="flex min-h-40 flex-col items-center justify-center text-center">
                    <ShieldCheck size={28} className="text-emerald-400" />

                    <p className="mt-2 text-xs font-medium text-slate-300">
                        No issues identified
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500">
                        No findings were returned by the analyzer.
                    </p>
                </div>

            ) : (

                <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1 custom-scrollbar">
                    {findings.map((finding, index) => (
                        <FindingCard
                            key={finding.id || index}
                            finding={finding}
                        />
                    ))}
                </div>

            )}

        </div>
    );
}

// --------------------------------------------------
// Summary
// --------------------------------------------------

function AnalysisSummary({ summary = {} }) {

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-4">

            <div className="mb-3 flex items-center gap-2">
                <Sparkles size={16} className="text-blue-400" />

                <h3 className="text-sm font-semibold text-white">
                    Analysis Overview
                </h3>
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
                {summary.overview || "No overview available."}
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">

                <div>
                    <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 size={14} />
                        Strengths
                    </h4>

                    <ul className="space-y-2">
                        {(summary.strengths || []).map((item, index) => (
                            <li key={index} className="flex gap-2 text-[11px] leading-relaxed text-slate-400">
                                <span className="mt-1 text-emerald-400">•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-amber-400">
                        <AlertTriangle size={14} />
                        Weaknesses
                    </h4>

                    <ul className="space-y-2">
                        {(summary.weaknesses || []).map((item, index) => (
                            <li key={index} className="flex gap-2 text-[11px] leading-relaxed text-slate-400">
                                <span className="mt-1 text-amber-400">•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

        </div>
    );
}

// --------------------------------------------------
// Recommendations
// --------------------------------------------------

function Recommendations({ recommendations = [] }) {

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-4">

            <div className="mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-blue-400" />

                <h3 className="text-sm font-semibold text-white">
                    Recommendations
                </h3>
            </div>

            {recommendations.length === 0 ? (
                <p className="text-xs text-slate-500">
                    No recommendations available.
                </p>
            ) : (

                <div className="grid gap-2 md:grid-cols-2">

                    {recommendations.map((item, index) => {

                        const priority = item.priority?.toLowerCase() || "low";

                        return (
                            <div
                                key={item.id || index}
                                className="rounded-lg border border-white/[0.06] bg-[#111A29] p-3"
                            >

                                <div className="flex items-center justify-between gap-2">

                                    <span className="text-[10px] font-semibold text-slate-500">
                                        {item.id || `R00${index + 1}`}
                                    </span>

                                    <span className={`rounded-md px-2 py-0.5 text-[9px] font-semibold uppercase ${priorityStyles[priority] || priorityStyles.low}`}>
                                        {priority} Priority
                                    </span>

                                </div>

                                <h4 className="mt-2 text-xs font-semibold text-slate-200">
                                    {item.title}
                                </h4>

                                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                                    {item.description}
                                </p>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}

// --------------------------------------------------
// Positive Observations
// --------------------------------------------------

function PositiveObservations({ observations = [] }) {

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-4">

            <div className="mb-4 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400" />

                <h3 className="text-sm font-semibold text-white">
                    Positive Observations
                </h3>
            </div>

            {observations.length === 0 ? (
                <p className="text-xs text-slate-500">
                    No positive observations available.
                </p>
            ) : (

                <div className="grid gap-2 md:grid-cols-2">

                    {observations.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-lg border border-white/[0.06] bg-[#111A29] p-3"
                        >

                            <h4 className="text-xs font-semibold text-slate-200">
                                {item.title}
                            </h4>

                            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                                {item.description}
                            </p>

                            {item.line_start != null && (
                                <p className="mt-2 text-[10px] text-slate-600">
                                    Lines {item.line_start}
                                    {item.line_end != null && item.line_end !== item.line_start
                                        ? `–${item.line_end}`
                                        : ""}
                                </p>
                            )}

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

// --------------------------------------------------
// Improved Code
// --------------------------------------------------


function ImprovedCode({ improvedCode }) {

    const [copied, setCopied] = useState(false);

    if (!improvedCode) return null;

    const content = improvedCode.content?.trim() || "";
    const lines = content.split("\n");

    const isAvailable = improvedCode.available && content.length > 0;

    const appearsIncomplete =
        isAvailable && lines.length < 5;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch (error) {
            console.error("Unable to copy code:", error);
        }
    };

    return (
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B111C]">

            {/* Header */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#101827] px-4 py-3">

                <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10">
                        <Code2 size={17} className="text-blue-400" />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-100">
                            Improved Code
                        </h3>

                        <p className="mt-0.5 text-[10px] text-slate-500">
                            AI-generated code improvements
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-2">

                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-slate-400">
                        {improvedCode.language || "Source"}
                    </span>

                    <button
                        onClick={handleCopy}
                        disabled={!isAvailable}
                        className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.05] px-3 py-2 text-[10px] font-semibold text-slate-300 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-300 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {copied ? (
                            <Check size={13} className="text-emerald-400" />
                        ) : (
                            <Copy size={13} />
                        )}

                        {copied ? "Copied" : "Copy Code"}
                    </button>

                </div>

            </div>

            {/* Code Status */}

            {appearsIncomplete && (

                <div className="flex items-center gap-2 border-b border-amber-500/10 bg-amber-500/[0.05] px-4 py-2.5">

                    <AlertTriangle
                        size={14}
                        className="shrink-0 text-amber-400"
                    />

                    <p className="text-[10px] leading-relaxed text-amber-300">
                        The generated code appears incomplete. The AI returned only a short code fragment. Do not treat this as a complete replacement.
                    </p>

                </div>

            )}

            {/* Editor */}

            <div className="bg-[#090E17]">

                {/* Editor Toolbar */}

                <div className="flex items-center justify-between border-b border-white/[0.05] px-4 py-2">

                    <div className="flex items-center gap-2">

                        <FileCode2 size={13} className="text-blue-400" />

                        <span className="text-[10px] text-slate-400">
                            improved_code.{{
                                Python: "py",
                                Java: "java",
                                "C++": "cpp",
                                C: "c",
                                JavaScript: "js",
                                TypeScript: "ts",
                                Go: "go",
                                Rust: "rs"
                            }[improvedCode.language] || "txt"}
                        </span>

                    </div>

                    <span className="text-[10px] tabular-nums text-slate-600">
                        {lines.length} lines
                    </span>

                </div>

                {/* Code Content */}

                {isAvailable ? (

                    <div className="max-h-[480px] overflow-auto py-3 font-mono text-[11px] leading-[22px]">

                        <table className="w-full border-collapse">

                            <tbody>
                                {lines.map((line, index) => (

                                    <tr
                                        key={index}
                                        className="group hover:bg-white/[0.025]"
                                    >

                                        <td className="w-12 select-none border-r border-white/[0.05] px-3 text-right text-slate-700">
                                            {index + 1}
                                        </td>

                                        <td className="whitespace-pre px-4 text-slate-300">
                                            {line || " "}
                                        </td>

                                    </tr>

                                ))}
                            </tbody>

                        </table>

                    </div>

                ) : (

                    <div className="flex min-h-48 flex-col items-center justify-center px-5 text-center">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03]">
                            <Code2 size={19} className="text-slate-500" />
                        </div>

                        <h4 className="mt-3 text-xs font-semibold text-slate-300">
                            Improved code unavailable
                        </h4>

                        <p className="mt-1 max-w-sm text-[10px] leading-relaxed text-slate-500">
                            The analyzer did not return an improved code implementation for this submission.
                        </p>

                    </div>

                )}

            </div>

            {/* Changes Made */}

            {improvedCode.changes?.length > 0 && (

                <div className="border-t border-white/[0.07] bg-[#101827] p-4">

                    <div className="mb-3 flex items-center gap-2">
                        <Sparkles size={14} className="text-blue-400" />

                        <h4 className="text-xs font-semibold text-slate-200">
                            Improvements Applied
                        </h4>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">

                        {improvedCode.changes.map((change, index) => (

                            <div
                                key={index}
                                className="flex items-start gap-2 rounded-lg border border-white/[0.05] bg-[#0B111C] p-3"
                            >

                                <CheckCircle2
                                    size={13}
                                    className="mt-0.5 shrink-0 text-emerald-400"
                                />

                                <p className="text-[11px] leading-relaxed text-slate-400">
                                    {typeof change === "string"
                                        ? change
                                        : JSON.stringify(change)}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            )}

            {/* Footer */}

            <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5">

                <span className="text-[10px] text-slate-600">
                    Generated by PatchPilot AI
                </span>

                <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    <ShieldCheck size={12} />
                    Review before using
                </span>

            </div>

        </div>
    );
}


// --------------------------------------------------
// Main Analyse Results
// --------------------------------------------------

function AnalyseResults({ result }) {

    if (!result) return null;

    const {
        overall_score,
        grade,
        category_scores = [],
        findings = [],
        summary = {},
        recommendations = [],
        positive_observations = [],
        improved_code
    } = result;

    return (
        <section className="w-full space-y-3">

            {/* Report Header */}

            <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0D1320] px-4 py-3">

                <div className="flex items-center gap-2.5">

                    <Activity size={17} className="text-blue-400" />

                    <div>
                        <h2 className="text-sm font-bold text-white">
                            Code Analysis Report
                        </h2>

                        <p className="text-[10px] text-slate-500">
                            Detailed code quality evaluation
                        </p>
                    </div>

                </div>

                <span className="flex items-center gap-1.5 text-[10px] font-medium text-blue-400">
                    <Sparkles size={12} />
                    PatchPilot AI
                </span>

            </div>

            {/* Top Two Column Layout */}

            <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-12">

                {/* Left Column */}

                <div className="space-y-3 lg:col-span-4">

                    <OverallScore
                        score={overall_score}
                        grade={grade}
                    />

                    <CategoryScores
                        categories={category_scores}
                    />

                </div>

                {/* Right Column */}

                <div className="lg:col-span-8">

                    <FindingsList
                        findings={findings}
                    />

                </div>

            </div>

            {/* Bottom Full Width Sections */}

            <AnalysisSummary summary={summary} />

            <Recommendations
                recommendations={recommendations}
            />

            <PositiveObservations
                observations={positive_observations}
            />

            <ImprovedCode improvedCode={improved_code} />

            {/* Footer */}

            <div className="flex items-center justify-between px-1 py-2">

                <p className="text-[10px] text-slate-600">
                    Generated by PatchPilot AI
                </p>

                <span className="flex items-center gap-1 text-[10px] text-slate-600">
                    <FileCode2 size={11} />
                    Analyse Mode
                </span>

            </div>

        </section>
    );
}

export default AnalyseResults;
