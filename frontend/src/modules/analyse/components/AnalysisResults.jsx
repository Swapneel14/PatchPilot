
import { Activity, Sparkles } from "lucide-react";

function AnalyseResults({ result }) {

    if (!result) return null;

    return (
        <section className="w-full space-y-3">

            <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0D1320] px-4 py-3">

                <div className="flex items-center gap-2.5">

                    <Activity size={17} className="text-blue-400" />

                    <div>
                        <h2 className="text-sm font-bold text-white">
                            Code Analysis Report
                        </h2>

                        <p className="text-[10px] text-slate-500">
                            Analyse Mode evaluation
                        </p>
                    </div>

                </div>

                <span className="flex items-center gap-1.5 text-[10px] font-medium text-blue-400">
                    <Sparkles size={12} />
                    PatchPilot AI
                </span>

            </div>

            <pre className="overflow-x-auto rounded-xl border border-white/[0.07] bg-[#0D1320] p-4 text-xs leading-relaxed text-slate-300">
                {JSON.stringify(result, null, 2)}
            </pre>

        </section>
    );
}

export default AnalyseResults;
