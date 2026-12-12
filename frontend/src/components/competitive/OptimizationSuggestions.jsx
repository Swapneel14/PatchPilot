
import {
    Zap,
    Lightbulb,
    ArrowUpRight,
    Gauge,
    Code2
} from "lucide-react";

function OptimizationSuggestions({ suggestions }) {

    if (
        !suggestions ||
        (Array.isArray(suggestions) && suggestions.length === 0)
    ) {
        return null;
    }

    const items = Array.isArray(suggestions)
        ? suggestions
        : [suggestions];

    const getDetails = (item) => {
        if (typeof item === "string") {
            return {
                title: "Optimization Suggestion",
                description: item,
                category: "GENERAL"
            };
        }

        return {
            title:
                item.title ||
                item.name ||
                item.category ||
                "Optimization Suggestion",

            description:
                item.description ||
                item.suggestion ||
                item.message ||
                JSON.stringify(item),

            category: String(item.category || "GENERAL").toUpperCase()
        };
    };

    return (
        <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D1320]">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">

                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/15 bg-amber-500/10 text-amber-400">
                        <Zap size={16} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-200">
                            Optimization Suggestions
                        </h3>
                        <p className="text-[11px] text-slate-500">
                            Opportunities to improve your solution
                        </p>
                    </div>
                </div>

                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-slate-400">
                    {items.length} SUGGESTIONS
                </span>

            </div>

            {/* Suggestion Cards */}
            <div className="space-y-2.5 p-3">

                {items.map((item, index) => {
                    const details = getDetails(item);

                    return (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-r from-amber-500/[0.045] via-[#111827] to-[#111827] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/20 hover:shadow-lg hover:shadow-black/20"
                        >

                            {/* Subtle Glow */}
                            <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-amber-400 opacity-[0.05] blur-2xl" />

                            <div className="relative">

                                {/* Top Row */}
                                <div className="flex items-center justify-between gap-3">

                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/15 bg-amber-500/10 text-amber-400">
                                            <Lightbulb size={15} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-slate-200">
                                                {details.title}
                                            </p>
                                            <p className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-amber-400/70">
                                                SUGGESTION {String(index + 1).padStart(2, "0")}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="shrink-0 rounded-md border border-amber-500/15 bg-amber-500/[0.07] px-2 py-1 text-[9px] font-bold tracking-wider text-amber-400">
                                        {details.category}
                                    </span>

                                </div>

                                {/* Description */}
                                <p className="mt-3 text-xs leading-[1.8] text-slate-400">
                                    {details.description}
                                </p>

                                {/* Footer */}
                                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">

                                    <div className="flex items-center gap-1.5">
                                        <Gauge size={12} className="text-amber-400/70" />
                                        <span className="text-[10px] font-medium text-slate-500">
                                            Potential improvement
                                        </span>
                                    </div>

                                    <ArrowUpRight
                                        size={14}
                                        className="text-slate-600 transition-colors group-hover:text-amber-400"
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

export default OptimizationSuggestions;
