
function LanguageSelector({ language, setLanguage }) {
    const languages = [
        "Java", "Python", "C++", "C",
        "JavaScript", "TypeScript", "Go", "Rust"
    ];

    return (
        <div className="relative w-36">
            <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full appearance-none rounded-lg border border-white/10 bg-[#0B101B] px-3 py-2 text-sm font-medium text-slate-200 outline-none transition hover:border-white/20 focus:border-blue-500/60"
            >
                {languages.map((lang) => (
                    <option key={lang} value={lang}>
                        {lang}
                    </option>
                ))}
            </select>

            <svg
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            >
                <path d="m6 9 6 6 6-6" />
            </svg>
        </div>
    );
}

export default LanguageSelector;
