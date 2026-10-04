import React, { useState, useEffect } from "react";
import { problemApi } from "../../services/problemApi";
import { useAuth } from "../../context/AuthContext";
import ProblemCard from "../../components/ProblemCard/ProblemCard";
import Loader from "../../components/Loader/Loader";
import { Search, Filter, Sparkles, RefreshCw, AlertCircle } from "lucide-react";

const Problems = () => {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const fetchProblems = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await problemApi.getProblems();
      if (data.success && data.problems) {
        setProblems(data.problems);
      } else {
        setProblems([]);
      }
    } catch (err) {
      setError(err.message || "Failed to load problems from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  // Collect unique topic tags across all loaded problems
  const allTags = Array.from(
    new Set(problems.flatMap((p) => p.tags || []))
  ).sort();

  // Solved problem IDs set for quick lookup
  const solvedSet = new Set(user?.solvedProblems?.map((id) => id.toString()) || []);

  // Filtering Logic
  const filteredProblems = problems.filter((problem) => {
    // 1. Search filter
    const matchesSearch =
      problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    // 2. Difficulty filter
    const matchesDifficulty =
      selectedDifficulty === "All" || problem.difficulty === selectedDifficulty;

    // 3. Tag filter
    const matchesTag =
      selectedTag === "All" || problem.tags?.includes(selectedTag);

    // 4. Status filter
    const isSolved = solvedSet.has(problem._id?.toString());
    const matchesStatus =
      selectedStatus === "All" ||
      (selectedStatus === "Solved" && isSolved) ||
      (selectedStatus === "Unsolved" && !isSolved);

    return matchesSearch && matchesDifficulty && matchesTag && matchesStatus;
  });

  if (loading) {
    return <Loader message="Fetching curated problem set..." />;
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] px-4 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Title Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#30363d] pb-6">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              <span>Problem Set</span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-bold">
                {problems.length} Total
              </span>
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Select a problem to write, test, and submit your C++ code.
            </p>
          </div>

          <button
            onClick={fetchProblems}
            className="self-start md:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-xs font-semibold text-gray-300 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh List
          </button>
        </div>

        {/* Filter Controls Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#161b22] border border-[#30363d] shadow-xl">
          {/* Search Input */}
          <div className="relative md:col-span-2">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or topic (e.g. Two Sum, Array)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#0d1117] text-white text-sm rounded-xl border border-[#30363d] focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#0d1117] text-white text-sm rounded-xl border border-[#30363d] focus:outline-none focus:border-orange-500 cursor-pointer"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Status Dropdown */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#0d1117] text-white text-sm rounded-xl border border-[#30363d] focus:outline-none focus:border-orange-500 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Solved">Solved Only</option>
              <option value="Unsolved">Unsolved Only</option>
            </select>
          </div>
        </div>

        {/* Topic Tag Chips */}
        {allTags.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-semibold text-gray-500 shrink-0 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Topics:
            </span>
            <button
              onClick={() => setSelectedTag("All")}
              className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                selectedTag === "All"
                  ? "bg-orange-500 text-white"
                  : "bg-[#161b22] text-gray-400 hover:text-white border border-[#30363d]"
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                  selectedTag === tag
                    ? "bg-orange-500 text-white"
                    : "bg-[#161b22] text-gray-400 hover:text-white border border-[#30363d]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Problem List Cards */}
        {filteredProblems.length > 0 ? (
          <div className="space-y-3">
            {filteredProblems.map((problem, idx) => (
              <ProblemCard
                key={problem._id}
                problem={problem}
                index={idx + 1}
                isSolved={solvedSet.has(problem._id?.toString())}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 p-8 rounded-2xl bg-[#161b22] border border-[#30363d]">
            <Sparkles className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No problems found</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
              {problems.length === 0
                ? "The database doesn't have any problems seeded yet. Use the Admin panel to create your first problem!"
                : "No problems match your current search query or active filters."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Problems;
