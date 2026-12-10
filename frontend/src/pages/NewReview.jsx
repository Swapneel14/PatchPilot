import { useState } from "react";
import { Play, Code2, FileCode2, Sparkles } from "lucide-react";
import CodeEditor from "../components/editor/CodeEditor";

const starterCode = {
  python: `def login(username, password):
    query = "SELECT * FROM users WHERE username = '" + username + "'"
    return database.execute(query)
`,
  javascript: `function login(username, password) {
    const query = "SELECT * FROM users WHERE username = '" + username + "'";
    return database.execute(query);
}`,
  java: `public class Login {
    public void login(String username, String password) {
        System.out.println("Logging in " + username);
    }
}`,
};

export default function NewReview() {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(starterCode.python);
  const [isReviewing, setIsReviewing] = useState(false);

  const handleLanguageChange = (value) => {
    setLanguage(value);
    setCode(starterCode[value]);
  };

  const handleReview = () => {
    if (!code.trim()) {
      alert("Please enter some code first.");
      return;
    }

    setIsReviewing(true);

    // Backend integration will go here.
    setTimeout(() => {
      setIsReviewing(false);
      alert("Frontend is ready! We'll connect the AI review backend next.");
    }, 1000);
  };

  return (
    <div className="space-y-7">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-indigo-400">
          <Sparkles size={16} />
          AI-powered code analysis
        </div>

        <h1 className="text-3xl font-bold text-white">New Code Review</h1>

        <p className="mt-2 text-sm text-gray-500">
          Submit your code and let the AI Review Council analyze it.
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#111116] p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileCode2 size={19} className="text-indigo-400" />
            <h2 className="font-semibold text-white">Source Code</h2>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-400">Language</label>

            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="rounded-lg border border-white/10 bg-[#1a1a22] px-4 py-2 text-sm text-white outline-none focus:border-indigo-500"
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
              <option value="java">Java</option>
            </select>
          </div>
        </div>

        <CodeEditor
          code={code}
          setCode={setCode}
          language={language}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Code2 size={15} />
            {code.split("\n").length} lines
          </div>

          <button
            onClick={handleReview}
            disabled={isReviewing}
            className="flex items-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Play size={16} />
            {isReviewing ? "Preparing Review..." : "Review My Code"}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-indigo-400" />
          <h3 className="font-medium text-white">How PatchPilot works</h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          Your code will be analyzed by specialized AI reviewers for security
          vulnerabilities, bugs and code quality. A senior reviewer will
          combine their findings into a final report.
        </p>
      </div>
    </div>
  );
}