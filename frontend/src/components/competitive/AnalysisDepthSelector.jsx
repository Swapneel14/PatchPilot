
function AnalysisDepthSelector({ value, onChange }) {
    const depths = [
        {
            value: "quick",
            label: "Quick",
            description: "Major issues and complexity"
        },
        {
            value: "standard",
            label: "Standard",
            description: "Balanced code evaluation"
        },
        {
            value: "deep",
            label: "Deep",
            description: "Detailed correctness and optimization review"
        }
    ];

    return (
        <div className="space-y-2">
            {depths.map((depth) => {
                const active = value === depth.value;

                return (
                    <button
                        key={depth.value}
                        type="button"
                        onClick={() => onChange(depth.value)}
                        className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition ${
                            active
                                ? "border-blue-500/50 bg-blue-500/[0.08]"
                                : "border-white/[0.08] bg-[#0B101B] hover:border-white/20"
                        }`}
                    >
                        <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active
                                ? "border-blue-400 bg-blue-500"
                                : "border-slate-600"
                        }`}>
                            {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                        </span>

                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-slate-200">
                                {depth.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                                {depth.description}
                            </span>
                        </span>

                        {active && (
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400">
                                Selected
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}

export default AnalysisDepthSelector;
