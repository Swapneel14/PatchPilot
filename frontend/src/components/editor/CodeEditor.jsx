import Editor from "@monaco-editor/react";

export default function CodeEditor({
  code,
  setCode,
  language,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10">
      <Editor
        height="480px"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          padding: { top: 20 },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          fontFamily: "JetBrains Mono, monospace",
          tabSize: 4,
        }}
      />
    </div>
  );
}