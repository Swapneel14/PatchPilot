
import {
    ShieldCheck,
    AlertTriangle,
    CheckCircle2,
    CircleHelp,
    ArrowUpRight
} from "lucide-react";

function EdgeCaseAnalysis({ edgeCases }) {

    if (!edgeCases || (Array.isArray(edgeCases) && edgeCases.length === 0)) {
        return null;
    }

    const cases = Array.isArray(edgeCases)
        ? edgeCases
        : [edgeCases];

    const getStatus = (item) => {
        if (typeof item !== "object" || !item) return "info";

        const status = String(
            item.status || item.verdict || item.result || ""
        ).toLowerCase();

        if (
            ["passed", "pass", "handled", "covered", "correct"].includes(status)
        ) return "passed";

        if (
            ["failed", "fail", "missed", "not handled", "incorrect"].includes(status)
        ) return "failed";

        return "info";
    };

    const statusStyles = {
        passed: {
            icon: CheckCircle2,
            label: "PASSED",
            color: "text-emerald-400",
            background: "bg-emerald-500/[0.08]",
            border: "border-emerald-500/20",
            glow: "bg-emerald-400",
            accent: "from-emerald-500/[0.09]"
        },
        failed: {
            icon: AlertTriangle,
            label: "FAILED",
            color: "text-red-400",
            background: "bg-red-500/[0.08]",
            border: "border-red-500/20",
            glow: "bg-red-400",
            accent: "from-red-500/[0.09]"
        },
        info: {
            icon: CircleHelp,
            label: "REVIEW",
            color: "text-blue-400",
            background: "bg-blue-500/[0.08]",
            border: "border-blue-500/20",
            glow: "bg-blue-400",
            accent: "from-blue-500/[0.09]"
        }
    };

    const getDescription = (item) => {
        if (typeof item === "string") return item;

        return (
            item.description ||
            item.test_case ||
            item.case ||
            item.scenario ||
            item.message ||
            JSON.stringify(item)
        );
    };

    return (
        <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1320]">

            {/* Section Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">

                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/15 bg-purple-500/10 text-purple-400">
                        <ShieldCheck size={16} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-200">
                            Edge Case Analysis
                        </h3>
                        <p className="text-[11px] text-slate-500">
                            Boundary conditions and unusual inputs
                        </p>
                    </div>
                </div>

                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-slate-400">
                    {cases.length} CASES
                </span>

            </div>

            {/* Premium Edge Case Cards */}
            <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2">

                {cases.map((item, index) => {

                    const status = getStatus(item);
                    const style = statusStyles[status];
                    const StatusIcon = style.icon;

                    return (
                        <div
                            key={index}
                            className={`group relative overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br ${style.accent} to-[#101725] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.16] hover:shadow-lg hover:shadow-black/20`}
                        >

                            {/* Subtle Accent Glow */}
                            <div className={`pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full opacity-[0.06] blur-2xl ${style.glow}`} />

                            <div className="relative">

                                {/* Card Top Row */}
                                <div className="flex items-center justify-between gap-2">

                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.07] bg-black/20 font-mono text-[10px] font-bold text-slate-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="text-[10px] font-semibold tracking-[0.14em] text-slate-500">
                                            EDGE CASE
                                        </span>
                                    </div>

                                    <span className={`flex items-center gap-1.5 rounded-md border px-2 py-1 text-[9px] font-bold tracking-wider ${style.color} ${style.background} ${style.border}`}>
                                        <StatusIcon size={11} strokeWidth={2.5} />
                                        {style.label}
                                    </span>

                                </div>

                                {/* Description */}
                                <div className="mt-3 min-h-[55px]">
                                    <p className="text-xs leading-[1.7] text-slate-300">
                                        {getDescription(item)}
                                    </p>
                                </div>

                                {/* Bottom Accent */}
                                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                                    <div className="flex items-center gap-1.5">
                                        <span className={`h-1.5 w-1.5 rounded-full ${style.glow}`} />
                                        <span className="text-[10px] font-medium text-slate-500">
                                            {status === "passed"
                                                ? "Condition handled"
                                                : status === "failed"
                                                ? "Needs attention"
                                                : "Requires verification"}
                                        </span>
                                    </div>

                                    <ArrowUpRight
                                        size={13}
                                        className="text-slate-600 transition-colors group-hover:text-slate-300"
                                    />
                                </div>

                            </div>
                        </div>
                    );
                })}

            </div>

        </section>
    );
}

export default EdgeCaseAnalysis;
