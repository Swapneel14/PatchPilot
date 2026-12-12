
function AnalysisDepthSelector({ value, onChange }) {

    const depths = [
        {
            value: "quick",
            label: "Quick",
            description: "Major issues and quick feedback"
        },
        {
            value: "standard",
            label: "Standard",
            description: "Balanced code evaluation"
        },
        {
            value: "deep",
            label: "Deep",
            description: "Detailed technical review"
        }
    ];

    return (
        <div className="grid grid-cols-3 gap-2">

            {depths.map((depth) => {

                const active = value === depth.value;

                return (
                    <button
                        key={depth.value}
                        type="button"
                        onClick={() => onChange(depth.value)}
                        className={`rounded-xl border p-3 text-left transition ${
                            active
                                ? "border-blue-500/50 bg-blue-500/[0.08]"
                                : "border-white/[0.07] bg-[#0B101B] hover:border-white/20"
                        }`}
                    >

                        <div className="flex items-center justify-between">

                            <p className="text-sm font-semibold text-slate-200">
                                {depth.label}
                            </p>

                            {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                            )}

                        </div>

                        <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
                            {depth.description}
                        </p>

                    </button>
                );
            })}

        </div>
    );
}

export default AnalysisDepthSelector;
