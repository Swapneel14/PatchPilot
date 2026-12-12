
import { Bug, AlertCircle, CheckCircle2, Info } from "lucide-react";

function CorrectnessAnalysis({ analysis }) {

    if (!analysis) return null;

    const getIcon = (severity) => {
        switch (severity) {
            case "high":
                return <AlertCircle size={15} />;
            case "medium":
                return <Bug size={15} />;
            case "low":
                return <Info size={15} />;
            default:
                return <CheckCircle2 size={15} />;
        }
    };

    const getSeverityStyle = (severity) => {
        switch (severity) {
            case "high":
                return {
                    color: "text-red-400",
                    background: "bg-red-500/10",
                    border: "border-red-500/20",
                    label: "HIGH"
                };
            case "medium":
                return {
                    color: "text-amber-400",
                    background: "bg-amber-500/10",
                    border: "border-amber-500/20",
                    label: "MEDIUM"
                };
            case "low":
                return {
                    color: "text-blue-400",
                    background: "bg-blue-500/10",
                    border: "border-blue-500/20",
                    label: "LOW"
                };
            default:
                return {
                    color: "text-emerald-400",
                    background: "bg-emerald-500/10",
                    border: "border-emerald-500/20",
                    label: "INFO"
                };
        }
    };

    const findings = Array.isArray(analysis)
        ? analysis
        : [analysis];

    return (
        <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1320]">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                        <Bug size={16} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-200">
                            Correctness Analysis
                        </h3>
                        <p className="text-[11px] text-slate-500">
                            Logical evaluation and potential issues
                        </p>
                    </div>
                </div>

                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[10px] font-medium text-slate-400">
                    {findings.length} {findings.length === 1 ? "FINDING" : "FINDINGS"}
                </span>
            </div>

            {/* Findings */}
            <div className="space-y-2 p-3">
                {findings.map((item, index) => {
                    const description =
                        typeof item === "string"
                            ? item
                            : item.description || item.message || JSON.stringify(item);

                    const severity = (
                        typeof item === "object" && item.severity
                            ? item.severity
                            : "info"
                    ).toLowerCase();

                    const style = getSeverityStyle(severity);

                    return (
                        <div
                            key={index}
                            className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
                        >
                            <div className="flex items-start gap-2.5">

                                <div className={`mt-0.5 ${style.color}`}>
                                    {getIcon(severity)}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs leading-6 text-slate-300">
                                        {description}
                                    </p>
                                </div>

                                <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold tracking-wider ${style.color} ${style.background} ${style.border}`}>
                                    {style.label}
                                </span>

                            </div>
                        </div>
                    );
                })}
            </div>

        </section>
    );
}

export default CorrectnessAnalysis;
