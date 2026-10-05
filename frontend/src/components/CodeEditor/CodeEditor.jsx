import React from "react";
import Editor from "@monaco-editor/react";
import { Play, RotateCcw, FileCode, CheckCircle2 } from "lucide-react";

const CodeEditor = ({
  code,
  onChange,
  language = "cpp",
  onLanguageChange,
  onResetCode,
  availableLanguages = [],
  theme = "vs-dark",
}) => {
  const defaultLanguageOptions = [
    { value: "cpp", label: "C++ (GCC 11)" },
    { value: "java", label: "Java 17" },
    { value: "python", label: "Python 3" },
    { value: "javascript", label: "JavaScript (Node.js)" },
  ];

  const languageOptions =
    availableLanguages && availableLanguages.length > 0
      ? defaultLanguageOptions.filter((opt) =>
          availableLanguages.map((l) => (typeof l === "string" ? l : l.language)).includes(opt.value)
        )
      : defaultLanguageOptions.filter((opt) => opt.value === "cpp" || opt.value === "java");

  return (
    <div className="flex flex-col h-full bg-[#161b22] rounded-xl border border-[#30363d] overflow-hidden shadow-xl">
      {/* Editor Header Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#21262d] border-b border-[#30363d]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-300">
            <FileCode className="w-4 h-4 text-orange-400" />
            <span>Language:</span>
          </div>

          <select
            value={language}
            onChange={(e) => onLanguageChange && onLanguageChange(e.target.value)}
            className="bg-[#0d1117] text-white text-xs font-medium px-3 py-1.5 rounded-md border border-[#30363d] focus:outline-none focus:border-orange-500 cursor-pointer"
          >
            {languageOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* {language !== "cpp" && (
            <span className="text-[11px] font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
              Note: C++,  is active in local backend judge
            </span>
          )} */}
        </div>

        <div className="flex items-center gap-2">
          {onResetCode && (
            <button
              onClick={onResetCode}
              title="Reset code to starter template"
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-gray-400 hover:text-white bg-[#0d1117] hover:bg-[#30363d] border border-[#30363d] rounded-md transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Code
            </button>
          )}
        </div>
      </div>

      {/* Monaco Editor Container */}
      <div className="flex-1 min-h-[400px]">
        <Editor
          height="100%"
          language={language === "cpp" ? "cpp" : language}
          theme={theme}
          value={code}
          onChange={(value) => onChange && onChange(value || "")}
          options={{
            fontSize: 14,
            fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            bracketPairColorization: { enabled: true },
            padding: { top: 12, bottom: 12 },
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            formatOnPaste: true,
            lineNumbersMinChars: 3,
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
