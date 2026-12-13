
import { motion } from "framer-motion";

import {
    ArrowRight,
    ArrowUpRight,
    Sparkles,
    Code2,
    BrainCircuit,
    Zap,
    ShieldCheck,
    Activity,
    Terminal,
    CheckCircle2,
    GitBranch,
    ChevronRight,
    Command,
    Search,
    Layers,
    Cpu,
    Lock
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 }
    }
};

const features = [
    {
        icon: BrainCircuit,
        title: "AI-Powered Analysis",
        description: "Understand your code beyond syntax with intelligent insights into quality, readability and maintainability.",
        color: "blue"
    },
    {
        icon: Activity,
        title: "Complexity Evaluation",
        description: "Evaluate time and space complexity to understand the efficiency of your competitive programming solutions.",
        color: "purple"
    },
    {
        icon: ShieldCheck,
        title: "Correctness Review",
        description: "Examine solution logic, identify potential edge cases and discover areas that need further verification.",
        color: "emerald"
    },
    {
        icon: Zap,
        title: "Code Optimization",
        description: "Explore meaningful improvements and optimized implementations to make your code better.",
        color: "amber"
    }
];

const steps = [
    {
        number: "01",
        title: "Submit Your Code",
        description: "Choose an analysis mode, provide your source code and configure your review requirements."
    },
    {
        number: "02",
        title: "AI Reviews Your Code",
        description: "PatchPilot evaluates your implementation and generates structured analysis based on the selected mode."
    },
    {
        number: "03",
        title: "Understand & Improve",
        description: "Explore insights, discover potential improvements and learn how to write better code."
    }
];

const modes = [
    {
        icon: Code2,
        number: "01",
        title: "Analyse Mode",
        subtitle: "Code Quality & Maintainability",
        description: "Improve your coding practices with detailed reviews of readability, naming conventions, maintainability and code structure.",
        tags: ["Code Quality", "Naming", "Readability"],
        path: "/analyse",
        color: "blue",
        available: true
    },
    {
        icon: Terminal,
        number: "02",
        title: "Competitive Mode",
        subtitle: "Logic, Complexity & Optimization",
        description: "Evaluate programming solutions through correctness checks, complexity analysis, edge-case reviews and optimization suggestions.",
        tags: ["Time Complexity", "Space Complexity", "Edge Cases"],
        path: "/competitive",
        color: "purple",
        available: true
    },
    {
        icon: Layers,
        number: "03",
        title: "Developer Mode",
        subtitle: "Architecture & Engineering Practices",
        description: "Explore code architecture, design patterns, debugging strategies, scalability and software engineering best practices.",
        tags: ["System Design", "Architecture", "Scalability"],
        path: null,
        color: "emerald",
        available: false
    },
    {
        icon: Cpu,
        number: "04",
        title: "Any Mode",
        subtitle: "General Purpose Code Intelligence",
        description: "A flexible AI-powered workspace designed to handle diverse coding tasks, explore implementations and understand unfamiliar code.",
        tags: ["Code Understanding", "Problem Solving", "AI Assistance"],
        path: null,
        color: "amber",
        available: false
    }
];

const technologies = [
    "React",
    "Tailwind CSS",
    "Python",
    "FastAPI",
    "LangChain",
    "Groq"
];

function Home() {

    const scrollToSection = (event, sectionId) => {
        event.preventDefault();

        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#070B14] text-white selection:bg-blue-500/30">

            {/* BACKGROUND EFFECTS */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/[0.08] blur-[130px]" />
                <div className="absolute -right-40 top-[500px] h-[500px] w-[500px] rounded-full bg-purple-600/[0.07] blur-[150px]" />
                <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.04] blur-[130px]" />
            </div>

            {/* NAVBAR */}
            <nav className="sticky top-0 z-50 bg-[#070B14]/75 backdrop-blur-xl">
                <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3.5 lg:px-12">

                    <a
                        href="/"
                        className="flex items-center gap-2.5"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
                            <Command size={19} className="text-blue-400" />
                        </div>

                        <span className="text-lg font-extrabold tracking-tight">
                            PatchPilot<span className="text-blue-400">.</span>
                        </span>
                    </a>

                    <div className="hidden items-center gap-8 md:flex">
                        <a href="#about" onClick={(e) => scrollToSection(e, "about")} className="text-sm text-slate-400 transition hover:text-white">
                            About
                        </a>

                        <a href="#features" onClick={(e) => scrollToSection(e, "features")} className="text-sm text-slate-400 transition hover:text-white">
                            Features
                        </a>

                        <a href="#workflow" onClick={(e) => scrollToSection(e, "workflow")} className="text-sm text-slate-400 transition hover:text-white">
                            Workflow
                        </a>

                        <a href="#modes" onClick={(e) => scrollToSection(e, "modes")} className="text-sm text-slate-400 transition hover:text-white">
                            Modes
                        </a>
                    </div>

                    <a
                        href="https://github.com/Swapneel14/PatchPilot"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-3.5 py-2 text-sm font-medium transition hover:bg-blue-500/10"
                    >
                        <GitBranch size={16} />
                        <span className="hidden sm:inline">GitHub</span>
                        <ArrowUpRight size={14} />
                    </a>
                </div>
            </nav>

            {/* HERO */}
            <section className="relative z-10 mx-auto grid min-h-[590px] max-w-[1400px] items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-24">

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: { staggerChildren: 0.13 }
                        }
                    }}
                >
                    <motion.div variants={fadeUp}>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2">
                            <Sparkles size={14} className="text-blue-400" />
                            <span className="text-xs font-semibold tracking-wide text-blue-300">
                                INTELLIGENT CODE ANALYSIS PLATFORM
                            </span>
                        </div>
                    </motion.div>

                    <motion.h1
                        variants={fadeUp}
                        className="max-w-3xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl"
                    >
                        Write Better Code.
                        <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                            Build With Confidence.
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
                    >
                        Meet your intelligent coding companion.

                        PatchPilot uses AI-powered analysis to evaluate,
                        understand and improve your code — helping you
                        become a better developer, one review at a time.
                    </motion.p>

                    <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#modes"
                            onClick={(e) => scrollToSection(e, "modes")}
                            className="group flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:bg-blue-400"
                        >
                            Explore Modes
                            <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                        </a>

                        <a
                            href="#about"
                            onClick={(e) => scrollToSection(e, "about")}
                            className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08]"
                        >
                            Discover PatchPilot
                        </a>
                    </motion.div>

                    <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-6">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CheckCircle2 size={15} className="text-emerald-400" />
                            AI-Powered Reviews
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CheckCircle2 size={15} className="text-emerald-400" />
                            Structured Insights
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CheckCircle2 size={15} className="text-emerald-400" />
                            Developer Focused
                        </div>
                    </motion.div>
                </motion.div>

                {/* HERO CODE PREVIEW */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9 }}
                    className="relative"
                >
                    <div className="absolute -inset-8 rounded-full bg-blue-500/[0.08] blur-[80px]" />

                    <div className="relative overflow-hidden rounded-2xl bg-[#0C1220] shadow-2xl shadow-black/40 ring-1 ring-white/[0.08]">

                        <div className="flex items-center justify-between px-5 py-4">
                            <div className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            </div>

                            <span className="text-xs text-slate-500">solution.java</span>
                            <Code2 size={16} className="text-blue-400" />
                        </div>

                        <div className="overflow-x-auto p-6 font-mono text-xs leading-8 sm:text-sm">
                            <div>
                                <span className="text-purple-400">public class</span>{" "}
                                <span className="text-yellow-200">Solution</span> {"{"}
                            </div>

                            <div className="pl-6">
                                <span className="text-purple-400">public static void</span>{" "}
                                <span className="text-blue-300">main</span>(String[] args) {"{"}
                            </div>

                            <div className="pl-12">
                                <span className="text-purple-400">int</span> [] arr = {"{2, 4, 6, 8, 10}"};
                            </div>

                            <div className="pl-12">
                                <span className="text-purple-400">int</span> sum = <span className="text-orange-300">0</span>;
                            </div>

                            <div className="pl-12 mt-3">
                                <span className="text-purple-400">for</span> (<span className="text-purple-400">int</span> num : arr) {"{"}
                            </div>

                            <div className="pl-16">sum += num;</div>
                            <div className="pl-12">{"}"}</div>
                            <div className="pl-12 mt-3">System.out.println(sum);</div>
                            <div className="pl-6">{"}"}</div>
                            <div>{"}"}</div>
                        </div>

                        <div className="p-5">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Sparkles size={16} className="text-blue-400" />
                                    <span className="text-sm font-bold text-white">AI Analysis</span>
                                </div>

                                <span className="rounded-md bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-400">
                                    REVIEW PREVIEW
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-blue-400/[0.05] p-3">
                                    <p className="text-[10px] text-slate-500">TIME COMPLEXITY</p>
                                    <p className="mt-1 text-xl font-bold text-blue-400">O(n)</p>
                                </div>

                                <div className="rounded-xl bg-purple-400/[0.05] p-3">
                                    <p className="text-[10px] text-slate-500">SPACE COMPLEXITY</p>
                                    <p className="mt-1 text-xl font-bold text-purple-400">O(1)</p>
                                </div>
                            </div>

                            <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-400/[0.06] p-3">
                                <CheckCircle2 size={16} className="text-emerald-400" />
                                <span className="text-xs text-slate-300">
                                    Sample review visualization
                                </span>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        animate={{ y: [0, -9, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute -right-5 -top-6 hidden items-center gap-2 rounded-xl bg-[#151D2D] px-4 py-3 shadow-xl ring-1 ring-white/10 sm:flex"
                    >
                        <Sparkles size={17} className="text-blue-400" />
                        <span className="text-xs font-semibold">Intelligent Code Review</span>
                    </motion.div>
                </motion.div>
            </section>

            {/* ANALYSIS MODES */}
            <section
                id="modes"
                className="relative z-10 scroll-mt-24 mx-auto max-w-[1250px] px-6 py-16 lg:px-12"
            >
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-400">
                            Explore PatchPilot
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                            Choose Your Analysis Mode.
                        </h2>

                        <p className="mt-2 text-sm text-slate-400">
                            Select the right perspective for your code.
                        </p>
                    </div>

                    <span className="hidden rounded-full bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:block">
                        02 Modes Available · 02 Coming Soon
                    </span>
                </motion.div>

                <div className="grid gap-4 lg:grid-cols-2">
                    {modes.map((mode, index) => {
                        const Icon = mode.icon;
                        const isBlue = mode.color === "blue";
                        const isPurple = mode.color === "purple";
                        const isEmerald = mode.color === "emerald";

                        const accent = isBlue
                            ? "blue"
                            : isPurple
                                ? "purple"
                                : isEmerald
                                    ? "emerald"
                                    : "amber";

                        const accentClasses = {
                            blue: {
                                ring: "ring-blue-400/15 hover:ring-blue-400/40",
                                icon: "bg-blue-500/10 text-blue-400",
                                subtitle: "text-blue-400",
                                glow: "bg-blue-500/15",
                                button: "bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white"
                            },
                            purple: {
                                ring: "ring-purple-400/15 hover:ring-purple-400/40",
                                icon: "bg-purple-500/10 text-purple-400",
                                subtitle: "text-purple-400",
                                glow: "bg-purple-500/15",
                                button: "bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white"
                            },
                            emerald: {
                                ring: "ring-emerald-400/15",
                                icon: "bg-emerald-500/10 text-emerald-400",
                                subtitle: "text-emerald-400",
                                glow: "bg-emerald-500/15",
                                button: "bg-emerald-500/10 text-emerald-400"
                            },
                            amber: {
                                ring: "ring-amber-400/15",
                                icon: "bg-amber-500/10 text-amber-400",
                                subtitle: "text-amber-400",
                                glow: "bg-amber-500/15",
                                button: "bg-amber-500/10 text-amber-400"
                            }
                        };

                        const styles = accentClasses[accent];

                        return (
                            <motion.div
                                key={mode.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                                className={`group relative overflow-hidden rounded-2xl bg-[#0C1220] p-5 ring-1 transition-all duration-300 sm:p-6 ${
                                    styles.ring
                                } ${
                                    mode.available
                                        ? "hover:-translate-y-1.5"
                                        : "cursor-not-allowed"
                                }`}
                            >
                                <div
                                    className={`pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full blur-[85px] ${styles.glow}`}
                                />

                                {/* CARD CONTENT */}
                                <div className={`relative ${!mode.available ? "blur-[2px] opacity-50" : ""}`}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon}`}>
                                                <Icon size={21} />
                                            </div>

                                            <div>
                                                <h3 className="text-base font-bold text-white">
                                                    {mode.title}
                                                </h3>

                                                <p className={`mt-0.5 text-[11px] font-medium ${styles.subtitle}`}>
                                                    {mode.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-600">
                                            {mode.number}
                                        </span>
                                    </div>

                                    <p className="mt-5 max-w-xl text-[13px] leading-6 text-slate-400">
                                        {mode.description}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {mode.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="rounded-md bg-white/[0.035] px-2.5 py-1 text-[10px] font-medium text-slate-400"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-5 flex items-center justify-between pt-4">
                                        <span className="text-[10px] font-medium text-slate-600">
                                            AI-POWERED EVALUATION
                                        </span>

                                        {mode.available ? (
                                            <a
                                                href={mode.path}
                                                className={`group/link flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${styles.button}`}
                                            >
                                                Launch Mode
                                                <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                                            </a>
                                        ) : (
                                            <span className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold ${styles.button}`}>
                                                <Lock size={12} />
                                                Locked
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* COMING SOON OVERLAY */}
                                {!mode.available && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#070B14]/25 backdrop-blur-[1px]">
                                        <div className="rounded-2xl border border-white/10 bg-[#111827]/90 px-7 py-5 text-center shadow-2xl shadow-black/40">
                                            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06]">
                                                <Lock size={18} className="text-slate-300" />
                                            </div>

                                            <p className="mt-3 text-sm font-extrabold tracking-[0.18em] text-white">
                                                COMING SOON
                                            </p>

                                            <p className="mt-1 text-[10px] text-slate-400">
                                                Currently under development
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* ABOUT */}
            <motion.section
                id="about"
                className="relative z-10 scroll-mt-24 mx-auto max-w-[1200px] px-6 py-20 lg:px-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
            >
                <div className="mx-auto max-w-3xl text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                        About The Project
                    </span>

                    <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
                        More Than Just
                        <span className="text-blue-400"> Code Analysis.</span>
                    </h2>

                    <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
                        PatchPilot is an AI-powered code analysis platform
                        built to help developers and students understand
                        their code at a deeper level.

                        From evaluating coding practices to examining
                        algorithmic efficiency, PatchPilot transforms
                        code reviews into structured and actionable insights.
                    </p>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {[
                        {
                            icon: Code2,
                            title: "Understand",
                            text: "Get meaningful explanations of your code and its implementation."
                        },
                        {
                            icon: Search,
                            title: "Evaluate",
                            text: "Examine correctness, efficiency and coding practices."
                        },
                        {
                            icon: Zap,
                            title: "Improve",
                            text: "Discover optimization opportunities and better approaches."
                        }
                    ].map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ delay: index * 0.1 }}
                                className="group rounded-xl bg-[#0C1220] p-5 ring-1 ring-white/[0.07] transition hover:-translate-y-1 hover:ring-blue-400/30"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                                    <Icon size={19} className="text-blue-400" />
                                </div>

                                <h3 className="mt-4 text-base font-bold">{item.title}</h3>

                                <p className="mt-2 text-xs leading-6 text-slate-400">
                                    {item.text}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.section>

            {/* FEATURES */}
            <section
                id="features"
                className="relative z-10 scroll-mt-24 mx-auto max-w-[1400px] px-6 py-20 lg:px-12"
            >
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
                >
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                            Capabilities
                        </span>

                        <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
                            Everything Your Code Needs.
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-7 text-slate-400">
                        A collection of intelligent capabilities designed
                        to make understanding and improving code easier.
                    </p>
                </motion.div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        const colorClasses = {
                            blue: "text-blue-400 bg-blue-500/10",
                            purple: "text-purple-400 bg-purple-500/10",
                            emerald: "text-emerald-400 bg-emerald-500/10",
                            amber: "text-amber-400 bg-amber-500/10"
                        };

                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-xl bg-[#0C1220] p-6 ring-1 ring-white/[0.07] transition duration-300 hover:-translate-y-1 hover:ring-white/20"
                            >
                                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClasses[feature.color]}`}>
                                    <Icon size={20} />
                                </div>

                                <h3 className="mt-5 text-lg font-bold">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 max-w-lg text-sm leading-7 text-slate-400">
                                    {feature.description}
                                </p>

                                <ArrowUpRight
                                    size={18}
                                    className="absolute right-6 top-6 text-slate-600 transition group-hover:text-blue-400"
                                />
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* WORKFLOW */}
            <motion.section
                id="workflow"
                className="relative z-10 scroll-mt-24 mx-auto max-w-[1200px] px-6 py-20 lg:px-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
            >
                <div className="text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                        How It Works
                    </span>

                    <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
                        Three Steps. Better Code.
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
                        A straightforward workflow that turns your
                        source code into useful insights.
                    </p>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ delay: index * 0.12 }}
                            className="relative rounded-xl bg-[#0C1220] p-6 ring-1 ring-white/[0.07]"
                        >
                            <span className="text-4xl font-black tracking-tight text-blue-400/20">
                                {step.number}
                            </span>

                            <h3 className="mt-4 text-lg font-bold">{step.title}</h3>

                            <p className="mt-2 text-sm leading-7 text-slate-400">
                                {step.description}
                            </p>

                            {index !== 2 && (
                                <ChevronRight
                                    size={20}
                                    className="absolute right-5 top-8 hidden text-slate-700 md:block"
                                />
                            )}
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* TECHNOLOGY STACK */}
            <motion.section
                className="relative z-10 mx-auto max-w-[1100px] px-6 py-16 lg:px-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
            >
                <div className="text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                        Built With
                    </span>

                    <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                        Technology Behind PatchPilot.
                    </h2>

                    <p className="mt-3 text-sm text-slate-400">
                        A modern stack combining frontend engineering,
                        backend development and AI capabilities.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {technologies.map((tech, index) => (
                            <motion.div
                                key={tech}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className="rounded-lg bg-[#0C1220] px-5 py-3 text-sm font-semibold text-slate-300 ring-1 ring-white/[0.08] transition hover:-translate-y-1 hover:text-blue-400"
                            >
                                {tech}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* GITHUB CTA */}
            <motion.section
                className="relative z-10 px-6 py-20 lg:px-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
            >
                <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#111D35] via-[#0D1424] to-[#111027] px-7 py-14 text-center ring-1 ring-blue-400/20 sm:px-14">

                    <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />
                    <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-purple-500/10 blur-[100px]" />

                    <div className="relative">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.05]">
                            <GitBranch size={27} />
                        </div>

                        <h2 className="mt-6 text-3xl font-extrabold sm:text-5xl">
                            Explore the Project.
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-slate-400">
                            Interested in how PatchPilot works?

                            Explore the source code, discover the
                            implementation and follow the project's journey.
                        </p>

                        <a
                            href="https://github.com/Swapneel14/PatchPilot"
                            target="_blank"
                            rel="noreferrer"
                            className="mx-auto mt-7 flex w-fit items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#080D18] transition hover:-translate-y-1 hover:bg-blue-100"
                        >
                            <GitBranch size={18} />
                            View on GitHub
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </motion.section>

            {/* FOOTER */}
            <footer className="relative z-10 bg-[#080D16]/50 px-6 py-8 lg:px-12">
                <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-6 md:flex-row md:items-center">

                    <div>
                        <a
                            href="/"
                            className="flex items-center gap-2.5"
                            onClick={(e) => {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                                <Command size={18} className="text-blue-400" />
                            </div>

                            <span className="text-lg font-extrabold">
                                PatchPilot<span className="text-blue-400">.</span>
                            </span>
                        </a>

                        <p className="mt-2 text-xs text-slate-500">
                            Intelligent code analysis. Better development.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-6 text-xs font-medium text-slate-400">
                        <a href="#about" onClick={(e) => scrollToSection(e, "about")} className="transition hover:text-white">
                            About
                        </a>

                        <a href="#features" onClick={(e) => scrollToSection(e, "features")} className="transition hover:text-white">
                            Features
                        </a>

                        <a href="#modes" onClick={(e) => scrollToSection(e, "modes")} className="transition hover:text-white">
                            Modes
                        </a>

                        <a
                            href="https://github.com/Swapneel14/PatchPilot"
                            target="_blank"
                            rel="noreferrer"
                            className="transition hover:text-white"
                        >
                            GitHub
                        </a>
                    </div>
                </div>

                <div className="mx-auto mt-7 max-w-[1400px] pt-5 text-center">
                    <p className="text-xs text-slate-600">
                        © {new Date().getFullYear()} PatchPilot. Built for developers, by developers.
                    </p>
                </div>
            </footer>
        </main>
    );
}

export default Home;
