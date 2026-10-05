import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { problemApi } from "../../services/problemApi";
import Loader from "../../components/Loader/Loader";
import { ShieldCheck, Plus, Trash2, Edit3, Save, AlertCircle, CheckCircle2, Code } from "lucide-react";

const Admin = () => {
  const { user, isAdmin } = useAuth();

  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Form State for creating a new problem
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [tagsInput, setTagsInput] = useState("Array, Hash Table");
  const [description, setDescription] = useState("");
  const [functionName, setFunctionName] = useState("twoSum");
  const [returnType, setReturnType] = useState("vector<int>");
  const [starterCode, setStarterCode] = useState(
    `#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your code here\n        return {};\n    }\n};`
  );
  const [javaStarterCode, setJavaStarterCode] = useState(
    `import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your Java code here\n        return new int[]{};\n    }\n}`
  );
  const [testCasesInput, setTestCasesInput] = useState(
    `[\n  {"input": "[2, 7, 11, 15], 9", "expectedOutput": "[0, 1]", "isHidden": false}\n]`
  );

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const data = await problemApi.getProblems();
      if (data.success && data.problems) {
        setProblems(data.problems);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch problem list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchProblems();
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  const handleTitleChange = (val) => {
    setTitle(val);
    // Auto-generate slug from title
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-");
    setSlug(generatedSlug);
  };

  const handleCreateProblem = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    let parsedTestCases = [];
    try {
      parsedTestCases = JSON.parse(testCasesInput);
    } catch (e) {
      setError("Invalid JSON format in Test Cases field.");
      return;
    }

    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);

    const defaultJavaReturnType = returnType === "vector<int>" ? "int[]" : returnType;

    const languagesConfig = [
      {
        language: "cpp",
        functionName,
        parameters: [],
        returnType,
        starterCode,
        enabled: true,
      },
      {
        language: "java",
        functionName,
        parameters: [],
        returnType: defaultJavaReturnType,
        starterCode: javaStarterCode,
        enabled: true,
      },
    ];

    try {
      setActionLoading(true);
      const res = await problemApi.createProblem({
        title,
        slug,
        difficulty,
        tags,
        description,
        functionName,
        returnType,
        starterCode,
        languages: languagesConfig,
        testCases: parsedTestCases,
      });

      if (res.success) {
        setMessage("Problem created successfully with multi-language configurations!");
        setTitle("");
        setSlug("");
        setDescription("");
        fetchProblems();
      }
    } catch (err) {
      setError(err.message || "Failed to create problem.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteProblem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this problem?")) return;

    try {
      setActionLoading(true);
      const res = await problemApi.deleteProblem(id);
      if (res.success) {
        setMessage("Problem deleted successfully.");
        fetchProblems();
      }
    } catch (err) {
      setError(err.message || "Failed to delete problem.");
    } finally {
      setActionLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <ShieldCheck className="w-12 h-12 text-rose-500 mb-3" />
        <h2 className="text-xl font-bold text-white">Access Denied</h2>
        <p className="text-xs text-gray-400 mt-1">You must be logged in as an Admin to access this panel.</p>
      </div>
    );
  }

  if (loading) {
    return <Loader message="Loading admin problem manager..." />;
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] px-4 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-b border-[#30363d] pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-purple-400" />
              <span>Admin Problem Manager</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Create, modify, or remove C++ coding problems from the platform.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {/* Create Problem Form */}
        <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] shadow-xl space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-orange-400" />
            <span>Create New Problem</span>
          </h2>

          <form onSubmit={handleCreateProblem} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Problem Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Two Sum"
                  className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d] focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">URL Slug</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. two-sum"
                  className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d] focus:border-orange-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d] focus:border-orange-500"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Array, Hash Table"
                  className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Function Name</label>
                <input
                  type="text"
                  required
                  value={functionName}
                  onChange={(e) => setFunctionName(e.target.value)}
                  placeholder="twoSum"
                  className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Return Type</label>
                <input
                  type="text"
                  required
                  value={returnType}
                  onChange={(e) => setReturnType(e.target.value)}
                  placeholder="vector<int>"
                  className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d] font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Problem Description</label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target..."
                className="w-full px-3 py-2 bg-[#0d1117] text-white text-xs rounded-xl border border-[#30363d] focus:border-orange-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">C++ Starter Code Template</label>
                <textarea
                  rows={5}
                  value={starterCode}
                  onChange={(e) => setStarterCode(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0d1117] text-emerald-400 font-mono text-xs rounded-xl border border-[#30363d]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Java Starter Code Template</label>
                <textarea
                  rows={5}
                  value={javaStarterCode}
                  onChange={(e) => setJavaStarterCode(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0d1117] text-teal-400 font-mono text-xs rounded-xl border border-[#30363d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Test Cases (JSON Format)</label>
              <textarea
                rows={4}
                value={testCasesInput}
                onChange={(e) => setTestCasesInput(e.target.value)}
                className="w-full px-3 py-2 bg-[#0d1117] text-amber-300 font-mono text-xs rounded-xl border border-[#30363d]"
              />
            </div>

            <button
              type="submit"
              disabled={actionLoading}
              className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-lg shadow-orange-500/20"
            >
              {actionLoading ? "Creating..." : "Save & Publish Problem"}
            </button>
          </form>
        </div>

        {/* Existing Problems List */}
        <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-white">Existing Database Problems ({problems.length})</h2>

          <div className="divide-y divide-[#30363d]">
            {problems.map((prob) => (
              <div key={prob._id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white">{prob.title}</span>
                  <span className="text-gray-500 font-mono ml-2">({prob.slug})</span>
                  <span className="ml-3 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#21262d] text-gray-400 border border-[#30363d]">
                    {prob.difficulty}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteProblem(prob._id)}
                  className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                  title="Delete Problem"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
