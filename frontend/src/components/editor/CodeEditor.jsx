
import Editor from "@monaco-editor/react";

function CodeEditor({ code, setCode, language }) {
    const languageMap = {
        Java: "java",
        Python: "python",
        "C++": "cpp",
        C: "c",
        JavaScript: "javascript",
        TypeScript: "typescript",
        Go: "go",
        Rust: "rust"
    };

    const lineCount = code.split("\n").length;
    const fileName = {
        Java: "Main.java",
        Python: "solution.py",
        "C++": "solution.cpp",
        C: "solution.c",
        JavaScript: "solution.js",
        TypeScript: "solution.ts",
        Go: "main.go",
        Rust: "main.rs"
    };

    return (
        <div className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090E18] shadow-2xl shadow-black/30 transition-all duration-300 hover:border-blue-500/25">

            {/* TOP WINDOW BAR */}
            <div className="flex h-11 items-center justify-between border-b border-white/[0.07] bg-[#111827] px-4">

                <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                </div>

                <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    EDITOR ACTIVE
                </div>

                <div className="w-12" />
            </div>

            {/* FILE TAB BAR */}
            <div className="flex h-11 items-center justify-between border-b border-white/[0.06] bg-[#0D1421]">

                <div className="flex h-full items-center border-r border-white/[0.06] border-t-2 border-t-blue-500 bg-[#090E18] px-4">
                    <div className="flex items-center gap-2.5">
                        <span className="text-sm text-blue-400">{"</>"}</span>

                        <span className="text-xs font-medium text-slate-300">
                            {fileName[language] || "solution.txt"}
                        </span>

                        {code.length > 0 && (
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-3 px-4">
                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {language}
                    </span>
                </div>
            </div>

            {/* EDITOR */}
            <div className="relative bg-[#090E18] py-2">
                <Editor
                    height="460px"
                    language={languageMap[language] || "plaintext"}
                    theme="vs-dark"
                    value={code}
                    onChange={(value) => setCode(value || "")}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineHeight: 24,
                        fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                        fontLigatures: true,
                        lineNumbers: "on",
                        lineNumbersMinChars: 3,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 4,
                        wordWrap: "on",
                        padding: {
                            top: 20,
                            bottom: 20
                        },
                        renderLineHighlight: "all",
                        cursorBlinking: "smooth",
                        cursorSmoothCaretAnimation: "on",
                        smoothScrolling: true,
                        bracketPairColorization: {
                            enabled: true
                        },
                        guides: {
                            indentation: true,
                            bracketPairs: true
                        },
                        folding: true,
                        matchBrackets: "always",
                        selectionHighlight: true,
                        occurrencesHighlight: "singleFile",
                        overviewRulerBorder: false,
                        hideCursorInOverviewRuler: true,
                        scrollbar: {
                            verticalScrollbarSize: 7,
                            horizontalScrollbarSize: 7,
                            useShadows: false
                        }
                    }}
                />
            </div>

            {/* STATUS BAR */}
            <div className="flex h-9 items-center justify-between border-t border-white/[0.06] bg-[#111827] px-4">

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span className="text-[10px] font-medium text-slate-400">
                            Ready
                        </span>
                    </div>

                    <span className="hidden text-[10px] text-slate-600 sm:block">
                        PatchPilot Editor
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-[10px] text-slate-500">
                        Ln {lineCount}
                    </span>

                    <span className="text-[10px] text-slate-500">
                        Spaces: 4
                    </span>

                    <span className="text-[10px] font-medium text-blue-400">
                        {language}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default CodeEditor;
