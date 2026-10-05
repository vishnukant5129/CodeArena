import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { problemApi } from "../../services/problemApi";
import { submissionApi } from "../../services/submissionApi";
import { useAuth } from "../../context/AuthContext";
import CodeEditor from "../../components/CodeEditor/CodeEditor";
import SubmissionResult from "../../components/SubmissionResult/SubmissionResult";
import Loader from "../../components/Loader/Loader";
import {
  ArrowLeft,
  Play,
  Send,
  FileText,
  History,
  Terminal,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Code
} from "lucide-react";

const Problem = () => {
  const { id } = useParams();
  const { isAuthenticated, refreshProfile } = useAuth();

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Editor & Submission State
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("cpp");
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeLeftTab, setActiveLeftTab] = useState("description"); // "description" | "submissions"
  const [activeBottomTab, setActiveBottomTab] = useState("testcases"); // "testcases" | "result"
  const [submissionResult, setSubmissionResult] = useState(null);
  const [pastSubmissions, setPastSubmissions] = useState([]);
  const [fetchingSubmissions, setFetchingSubmissions] = useState(false);

  const getDefaultStarterCode = (lang, funcName = "solution", retType = "int") => {
    if (lang === "cpp") {
      return `#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    ${retType} ${funcName}() {\n        // Write your solution here\n        return {};\n    }\n};\n`;
    }
    if (lang === "java") {
      const javaRetType = retType === "vector<int>" ? "int[]" : retType;
      return `import java.util.*;\n\nclass Solution {\n    public ${javaRetType} ${funcName}() {\n        // Write your solution here\n        return new int[]{};\n    }\n}\n`;
    }
    return `// Write your ${lang} solution here\n`;
  };

  // Fetch Problem Details
  useEffect(() => {
    const fetchProblemDetail = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await problemApi.getProblemById(id);

        if (data.success && data.problem) {
          setProblem(data.problem);

          if (data.problem.languages && data.problem.languages.length > 0) {
            const cppConfig = data.problem.languages.find((lang) => lang.language === "cpp");
            if (cppConfig) {
              setCode(cppConfig.starterCode);
              setLanguage("cpp");
            } else {
              const firstLanguage = data.problem.languages[0];
              setLanguage(firstLanguage.language);
              setCode(firstLanguage.starterCode);
            }
          } else {
            const funcName = data.problem.functionName || "solution";
            const retType = data.problem.returnType || "int";
            setLanguage("cpp");
            setCode(
              data.problem.starterCode || getDefaultStarterCode("cpp", funcName, retType)
            );
          }
        }
      } catch (err) {
        setError(err.message || "Failed to load problem statement.");
      } finally {
        setLoading(false);
      }
    };

    fetchProblemDetail();
  }, [id]);

  // Fetch past submissions when tab changes
  useEffect(() => {
    if (activeLeftTab === "submissions" && isAuthenticated) {
      const loadSubmissions = async () => {
        try {
          setFetchingSubmissions(true);
          const data = await submissionApi.getMySubmissions();
          if (data.success && data.submissions) {
            // Filter submissions for this specific problem
            const filtered = data.submissions.filter(
              (s) => s.problem?._id === id || s.problem === id
            );
            setPastSubmissions(filtered);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setFetchingSubmissions(false);
        }
      };
      loadSubmissions();
    }
  }, [activeLeftTab, id, isAuthenticated]);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);

    const languageConfig = problem?.languages?.find(
      (lang) => lang.language === newLanguage
    );

    if (languageConfig?.starterCode) {
      setCode(languageConfig.starterCode);
    } else if (problem?.starterCode && newLanguage === "cpp") {
      setCode(problem.starterCode);
    } else {
      setCode(
        getDefaultStarterCode(
          newLanguage,
          problem?.functionName || "solution",
          problem?.returnType || "int"
        )
      );
    }
  };

  const handleResetCode = () => {
    const selectedLanguageConfig = problem?.languages?.find(
      (lang) => lang.language === language
    );

    if (selectedLanguageConfig?.starterCode) {
      setCode(selectedLanguageConfig.starterCode);
    } else if (problem?.starterCode && language === "cpp") {
      setCode(problem.starterCode);
    } else {
      setCode(
        getDefaultStarterCode(
          language,
          problem?.functionName || "solution",
          problem?.returnType || "int"
        )
      );
    }
  };

  // Run Code against Sample Test Cases
  const handleRunCode = async () => {
    if (!isAuthenticated) {
      alert("Please sign in to run your code.");
      return;
    }

    try {
      setRunning(true);
      setActiveBottomTab("result");
      setSubmissionResult(null);

      const res = await submissionApi.runCode({
        problemId: id,
        code,
        language,
      });

      if (res.success && res.submission) {
        setSubmissionResult(res.submission);
      }
    } catch (err) {
      setSubmissionResult({
        status: "Runtime Error",
        errorMessage: err.message || "Execution failed.",
        testCasesPassed: 0,
        totalTestCases: 2,
        isRunOnly: true,
      });
    } finally {
      setRunning(false);
    }
  };

  // Submit Code to C++ Judge Engine
  const handleSubmitCode = async () => {
    if (!isAuthenticated) {
      alert("Please sign in to submit your solution.");
      return;
    }

    try {
      setSubmitting(true);
      setActiveBottomTab("result");
      setSubmissionResult(null);

      const res = await submissionApi.createSubmission({
        problemId: id,
        code,
        language,
      });

      if (res.success && res.submission) {
        setSubmissionResult(res.submission);
        // Refresh profile stats if accepted
        if (res.submission.status === "Accepted") {
          refreshProfile();
        }
      }
    } catch (err) {
      setSubmissionResult({
        status: "Runtime Error",
        errorMessage: err.message || "Submission failed.",
        testCasesPassed: 0,
        totalTestCases: problem?.testCases?.length || 0,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader message="Loading problem workspace & compiler environment..." />;
  }

  if (error || !problem) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
        <h2 className="text-xl font-bold text-white">Problem Not Found</h2>
        <p className="text-sm text-gray-400 mt-1 mb-6">{error || "Requested problem does not exist."}</p>
        <Link
          to="/problems"
          className="px-4 py-2 rounded-xl bg-orange-500 text-white font-bold text-sm"
        >
          Back to Problems List
        </Link>
      </div>
    );
  }

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case "Easy":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Medium":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "Hard":
        return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      default:
        return "text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col">
      {/* Top Header Bar */}
      <header className="bg-[#161b22] border-b border-[#30363d] px-4 py-2.5 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link
            to="/problems"
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white px-2.5 py-1 rounded-lg bg-[#21262d] hover:bg-[#30363d] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Problems</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <h1 className="text-base font-extrabold text-white tracking-tight">
              {problem.title}
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getDifficultyBadge(
                problem.difficulty
              )}`}
            >
              {problem.difficulty}
            </span>
          </div>
        </div>

        {/* Action Buttons: Run & Submit */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleRunCode}
            disabled={running || submitting}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-gray-200 font-bold text-xs transition-all hover:scale-105 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
            <span>{running ? "Running..." : "Run Code"}</span>
          </button>

          <button
            onClick={handleSubmitCode}
            disabled={running || submitting}
            className="flex items-center gap-2 px-5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold text-xs shadow-md shadow-emerald-500/20 transition-all hover:scale-105 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? "Judging..." : "Submit Solution"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Split Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 overflow-hidden">
        {/* Left Side: Problem Statement & Submissions Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-[#161b22] rounded-xl border border-[#30363d] overflow-hidden shadow-xl">
          {/* Left Panel Tabs */}
          <div className="flex items-center gap-1 px-3 py-2 bg-[#21262d] border-b border-[#30363d]">
            <button
              onClick={() => setActiveLeftTab("description")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeLeftTab === "description"
                ? "bg-[#161b22] text-orange-400 shadow-sm"
                : "text-gray-400 hover:text-white"
                }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Description
            </button>

            <button
              onClick={() => setActiveLeftTab("submissions")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeLeftTab === "submissions"
                ? "bg-[#161b22] text-orange-400 shadow-sm"
                : "text-gray-400 hover:text-white"
                }`}
            >
              <History className="w-3.5 h-3.5" />
              My Submissions
            </button>
          </div>

          {/* Left Panel Body */}
          <div className="flex-1 p-5 overflow-y-auto max-h-[calc(100vh-140px)] space-y-6">
            {activeLeftTab === "description" ? (
              <>
                {/* Title & Tags */}
                <div>
                  <h2 className="text-xl font-black text-white mb-2">{problem.title}</h2>
                  <div className="flex flex-wrap gap-1.5">
                    {problem.tags?.map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#21262d] text-gray-400 border border-[#30363d]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Problem Description HTML/Text */}
                <div className="text-sm text-gray-300 leading-relaxed space-y-3 whitespace-pre-wrap font-sans">
                  {problem.description}
                </div>

                {/* Examples List */}
                {problem.examples && problem.examples.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs font-extrabold text-white tracking-wider uppercase">
                      Examples
                    </h3>
                    {problem.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#0d1117] border border-[#30363d] space-y-2 text-xs font-mono"
                      >
                        <div className="font-semibold text-gray-300">Example {idx + 1}:</div>
                        <div>
                          <span className="text-gray-500">Input: </span>
                          <span className="text-emerald-400">{typeof ex.input === 'object' ? JSON.stringify(ex.input) : String(ex.input)}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Output: </span>
                          <span className="text-amber-400">{typeof ex.output === 'object' ? JSON.stringify(ex.output) : String(ex.output)}</span>
                        </div>
                        {ex.explanation && (
                          <div className="text-gray-400 text-[11px] font-sans italic border-t border-[#30363d] pt-1.5 mt-1.5">
                            <span className="font-semibold text-gray-300">Explanation: </span>
                            {ex.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Constraints List */}
                {problem.constraints && problem.constraints.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h3 className="text-xs font-extrabold text-white tracking-wider uppercase">
                      Constraints
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-xs font-mono text-gray-400">
                      {problem.constraints.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              /* Submissions Tab */
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold text-white tracking-wider uppercase mb-3">
                  Submission History
                </h3>
                {fetchingSubmissions ? (
                  <div className="text-center py-8 text-xs text-gray-400">
                    Loading your past submissions...
                  </div>
                ) : pastSubmissions.length > 0 ? (
                  pastSubmissions.map((sub) => (
                    <div
                      key={sub._id}
                      className="p-3 rounded-xl bg-[#0d1117] border border-[#30363d] flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        {sub.status === "Accepted" ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-400" />
                        )}
                        <div>
                          <span
                            className={`font-bold ${sub.status === "Accepted" ? "text-emerald-400" : "text-rose-400"
                              }`}
                          >
                            {sub.status}
                          </span>
                          <span className="text-[11px] text-gray-500 block">
                            {new Date(sub.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-gray-300">
                          {sub.executionTime !== null ? `${sub.executionTime} ms` : "N/A"}
                        </span>
                        <span className="text-[11px] text-gray-500 block uppercase">
                          {sub.language}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-xs text-gray-500">
                    No past submissions found for this problem yet.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Monaco Code Editor & Execution Results (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-3 min-h-[550px]">
          {/* Top Half: Code Editor */}
          <div className="flex-1 min-h-[360px]">
            <CodeEditor
              code={code}
              onChange={setCode}
              language={language}
              onLanguageChange={handleLanguageChange}
              onResetCode={handleResetCode}
              availableLanguages={problem?.languages}
            />
          </div>

          {/* Bottom Half: Test Drawer & Result Card */}
          <div className="bg-[#161b22] rounded-xl border border-[#30363d] p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#30363d] pb-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveBottomTab("testcases")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${activeBottomTab === "testcases"
                    ? "bg-[#21262d] text-orange-400"
                    : "text-gray-400 hover:text-white"
                    }`}
                >
                  Example Test Cases
                </button>
                <button
                  onClick={() => setActiveBottomTab("result")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${activeBottomTab === "result"
                    ? "bg-[#21262d] text-orange-400"
                    : "text-gray-400 hover:text-white"
                    }`}
                >
                  Judge Feedback
                </button>
              </div>

              {(submitting || running) && (
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 animate-pulse">
                  <Sparkles className="w-4 h-4" />
                  <span>{running ? "Running sample test cases..." : "Judging solution against all test cases..."}</span>
                </div>
              )}
            </div>

            {/* Test Drawer Content */}
            {activeBottomTab === "testcases" ? (
              <div className="space-y-3">
                {problem.testCases && problem.testCases.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {problem.testCases.slice(0, 3).map((tc, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-[#0d1117] border border-[#30363d] font-mono text-xs space-y-1.5"
                      >
                        <div className="text-[11px] font-bold text-gray-400">Case {idx + 1}</div>
                        <div>
                          <span className="text-gray-500">Input: </span>
                          <span className="text-emerald-400">{typeof tc.input === 'object' ? JSON.stringify(tc.input) : String(tc.input)}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Expected: </span>
                          <span className="text-amber-400">{typeof tc.expectedOutput === 'object' ? JSON.stringify(tc.expectedOutput) : String(tc.expectedOutput)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 italic py-2">
                    Default problem test cases configured in backend database.
                  </div>
                )}
              </div>
            ) : (
              /* Judge Result Tab */
              <div>
                {submissionResult ? (
                  <SubmissionResult
                    submission={submissionResult}
                    onClose={() => setSubmissionResult(null)}
                  />
                ) : (
                  <div className="text-center py-6 text-xs text-gray-500 font-medium">
                    Click "Submit Solution" to trigger the sandboxed C++ compiler and judge engine.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Problem;
