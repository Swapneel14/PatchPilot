
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

function VerdictCard({ verdict, isCorrect }) {

    const status = isCorrect === true
        ? {
            label: "Correct Solution",
            subtitle: "Your solution appears logically correct.",
            icon: CheckCircle2,
            theme: "emerald"
        }
        : isCorrect === false
        ? {
            label: "Incorrect Solution",
            subtitle: "Your solution has potential correctness issues.",
            icon: XCircle,
            theme: "red"
        }
        : {
            label: "Verdict Unavailable",
            subtitle: "The analysis could not determine correctness.",
            icon: AlertTriangle,
            theme: "amber"
        };

    const styles = {
        emerald: {
            container: "border-emerald-500/20 bg-gradient-to-r from-emerald-500/[0.10] via-emerald-500/[0.04] to-transparent",
            icon: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
            title: "text-emerald-400",
            dot: "bg-emerald-400",
            label: "text-emerald-400/70"
        },
        red: {
            container: "border-red-500/20 bg-gradient-to-r from-red-500/[0.10] via-red-500/[0.04] to-transparent",
            icon: "bg-red-500/15 text-red-400 border-red-500/20",
            title: "text-red-400",
            dot: "bg-red-400",
            label: "text-red-400/70"
        },
        amber: {
            container: "border-amber-500/20 bg-gradient-to-r from-amber-500/[0.10] via-amber-500/[0.04] to-transparent",
            icon: "bg-amber-500/15 text-amber-400 border-amber-500/20",
            title: "text-amber-400",
            dot: "bg-amber-400",
            label: "text-amber-400/70"
        }
    };

    const style = styles[status.theme];
    const StatusIcon = status.icon;

    return (
        <div className={`relative overflow-hidden rounded-xl border p-4 ${style.container}`}>

            {/* Decorative Glow */}
            <div className={`pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full opacity-[0.07] blur-3xl ${style.dot}`} />

            <div className="relative flex items-start gap-3">

                {/* Status Icon */}
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.icon}`}>
                    <StatusIcon size={23} strokeWidth={2} />
                </div>

                {/* Verdict Information */}
                <div className="min-w-0 flex-1">

                    <div className={`mb-1 flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] ${style.label}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        OVERALL VERDICT
                    </div>

                    <h3 className={`text-lg font-bold tracking-tight ${style.title}`}>
                        {status.label}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                        {status.subtitle}
                    </p>
                </div>

                {/* Status Badge */}
                <div className={`hidden rounded-md border px-2.5 py-1 text-[10px] font-bold tracking-wider sm:block ${style.icon}`}>
                    {isCorrect === true
                        ? "PASS"
                        : isCorrect === false
                        ? "FAIL"
                        : "N/A"}
                </div>

            </div>

            {/* AI Verdict Description */}
            {verdict && (
                <div className="relative mt-4 border-t border-white/[0.07] pt-3">
                    <p className="text-xs leading-6 text-slate-300/80">
                        {verdict}
                    </p>
                </div>
            )}

        </div>
    );
}

export default VerdictCard;
