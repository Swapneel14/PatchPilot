
import {
    Eye,
    Type,
    Wrench,
    Layers,
    Copy,
    Bug,
    ShieldCheck,
    FileText
} from "lucide-react";

const criteriaOptions = [
    {
        value: "readability",
        label: "Readability",
        description: "Code clarity and structure",
        icon: Eye
    },
    {
        value: "naming",
        label: "Naming Conventions",
        description: "Meaningful variable and function names",
        icon: Type
    },
    {
        value: "maintainability",
        label: "Maintainability",
        description: "Ease of future modifications",
        icon: Wrench
    },
    {
        value: "modularity",
        label: "Modularity",
        description: "Organization and separation of concerns",
        icon: Layers
    },
    {
        value: "duplication",
        label: "Code Duplication",
        description: "Repeated or redundant logic",
        icon: Copy
    },
    {
        value: "code_smells",
        label: "Code Smells",
        description: "Potential design and implementation issues",
        icon: Bug
    },
    {
        value: "best_practices",
        label: "Best Practices",
        description: "Language-specific coding practices",
        icon: ShieldCheck
    },
    {
        value: "documentation",
        label: "Documentation",
        description: "Comments and code documentation",
        icon: FileText
    }
];

function AnalysisCriteria({ selected, onChange }) {

    const toggleCriterion = (value) => {

        if (selected.includes(value)) {
            onChange(selected.filter(item => item !== value));
        } else {
            onChange([...selected, value]);
        }
    };

    return (
        <div className="space-y-3">

            <div className="flex items-center justify-between">

                <h3 className="text-sm font-semibold text-slate-200">
                    Analysis Criteria
                </h3>

                <span className="text-xs text-blue-400">
                    {selected.length} selected
                </span>

            </div>

            <div className="grid grid-cols-2 gap-2">

                {criteriaOptions.map((item) => {

                    const Icon = item.icon;
                    const active = selected.includes(item.value);

                    return (
                        <button
                            type="button"
                            key={item.value}
                            onClick={() => toggleCriterion(item.value)}
                            className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                                active
                                    ? "border-blue-500/50 bg-blue-500/[0.08]"
                                    : "border-white/[0.07] bg-[#0B101B] hover:border-white/20"
                            }`}
                        >

                            <Icon
                                size={17}
                                className={
                                    active
                                        ? "text-blue-400"
                                        : "text-slate-500"
                                }
                            />

                            <div className="min-w-0">

                                <p className="text-xs font-semibold text-slate-200">
                                    {item.label}
                                </p>

                                <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
                                    {item.description}
                                </p>

                            </div>

                        </button>
                    );
                })}

            </div>

        </div>
    );
}

export default AnalysisCriteria;
