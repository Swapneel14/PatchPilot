
import { Clock3, HardDrive, TrendingUp } from "lucide-react";

function ComplexityCard({ timeComplexity, spaceComplexity }) {

    const getComplexityInfo = (complexity) => {
        const value = (complexity || "Not available")
            .toLowerCase()
            .replace(/\s/g, "");

        if (value.includes("o(1)")) {
            return {
                level: 1,
                label: "Constant",
                description: "Does not grow with input size.",
                color: "emerald"
            };
        }

        if (value.includes("o(log")) {
            return {
                level: 2,
                label: "Logarithmic",
                description: "Grows very slowly.",
                color: "emerald"
            };
        }

        if (value.includes("o(nlog")) {
            return {
                level: 4,
                label: "Linearithmic",
                description: "Efficient for many sorting algorithms.",
                color: "blue"
            };
        }

        if (value.includes("o(n²)") || value.includes("o(n^2)") || value.includes("o(n2)")) {
            return {
                level: 6,
                label: "Quadratic",
                description: "Growth increases rapidly.",
                color: "amber"
            };
        }

        if (value.includes("o(n³)") || value.includes("o(n^3)") || value.includes("o(n3)")) {
            return {
                level: 7,
                label: "Cubic",
                description: "Can become expensive for large inputs.",
                color: "orange"
            };
        }

        if (value.includes("o(2^") || value.includes("o(2^n)")) {
            return {
                level: 8,
                label: "Exponential",
                description: "Growth becomes very rapid.",
                color: "red"
            };
        }

        if (value.includes("o(n)")) {
            return {
                level: 3,
                label: "Linear",
                description: "Grows proportionally with input size.",
                color: "blue"
            };
        }

        return {
            level: 0,
            label: "Unclassified",
            description: "Complexity classification unavailable.",
            color: "slate"
        };
    };

    const colorStyles = {
        emerald: {
            icon: "bg-emerald-500/10 text-emerald-400",
            text: "text-emerald-400",
            bar: "bg-emerald-400"
        },
        blue: {
            icon: "bg-blue-500/10 text-blue-400",
            text: "text-blue-400",
            bar: "bg-blue-400"
        },
        amber: {
            icon: "bg-amber-500/10 text-amber-400",
            text: "text-amber-400",
            bar: "bg-amber-400"
        },
        orange: {
            icon: "bg-orange-500/10 text-orange-400",
            text: "text-orange-400",
            bar: "bg-orange-400"
        },
        red: {
            icon: "bg-red-500/10 text-red-400",
            text: "text-red-400",
            bar: "bg-red-400"
        },
        slate: {
            icon: "bg-slate-500/10 text-slate-400",
            text: "text-slate-400",
            bar: "bg-slate-500"
        }
    };

    const ComplexityItem = ({ title, value, type }) => {
        const info = getComplexityInfo(value);
        const styles = colorStyles[info.color];
        const Icon = type === "time" ? Clock3 : HardDrive;

        return (
            <div className="rounded-xl border border-white/[0.08] bg-[#101521] p-4 transition-colors hover:border-white/[0.14]">

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${styles.icon}`}>
                            <Icon size={16} />
                        </div>

                        <span className="text-xs font-semibold text-slate-400">
                            {title}
                        </span>
                    </div>

                    <TrendingUp size={15} className="text-slate-600" />
                </div>

                <div className="mt-4">
                    <h3 className="font-mono text-2xl font-bold tracking-tight text-white">
                        {value || "N/A"}
                    </h3>

                    <p className={`mt-1 text-xs font-semibold ${styles.text}`}>
                        {info.label}
                    </p>
                </div>

                {/* Complexity Indicator */}
                <div className="mt-4">
                    <div className="flex gap-1">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div
                                key={index}
                                className={`h-1.5 flex-1 rounded-full ${
                                    index < info.level
                                        ? styles.bar
                                        : "bg-white/[0.07]"
                                }`}
                            />
                        ))}
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-slate-500">
                        {info.description}
                    </p>
                </div>

            </div>
        );
    };

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            <ComplexityItem
                title="TIME COMPLEXITY"
                value={timeComplexity}
                type="time"
            />

            <ComplexityItem
                title="SPACE COMPLEXITY"
                value={spaceComplexity}
                type="space"
            />

        </div>
    );
}

export default ComplexityCard;
