import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { problemApi } from "../../services/problemApi";
import { submissionApi } from "../../services/submissionApi";
import Loader from "../../components/Loader/Loader";
import {
  User,
  CheckCircle2,
  Trophy,
  History,
  ShieldCheck,
  Zap,
  Mail,
  Calendar,
  ArrowRight
} from "lucide-react";

const Profile = () => {
  const { user, isAuthenticated } = useAuth();

  const [allProblems, setAllProblems] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [probRes, subRes] = await Promise.all([
          problemApi.getProblems(),
          submissionApi.getMySubmissions().catch(() => ({ success: false })),
        ]);

        if (probRes.success && probRes.problems) {
          setAllProblems(probRes.problems);
        }

        if (subRes.success && subRes.submissions) {
          setSubmissions(subRes.submissions);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <User className="w-12 h-12 text-gray-600 mb-3" />
        <h2 className="text-xl font-bold text-white">Sign In Required</h2>
        <p className="text-xs text-gray-400 mt-1 mb-6">
          Please log in to view your profile analytics and solved problem metrics.
        </p>
        <Link to="/login" className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs">
          Sign In Now
        </Link>
      </div>
    );
  }

  if (loading) {
    return <Loader message="Generating user profile analytics..." />;
  }

  // Solved problem objects lookup
  const solvedIds = new Set(user?.solvedProblems?.map((id) => id.toString()) || []);
  const solvedProblemsList = allProblems.filter((p) => solvedIds.has(p._id?.toString()));

  const easySolved = solvedProblemsList.filter((p) => p.difficulty === "Easy").length;
  const mediumSolved = solvedProblemsList.filter((p) => p.difficulty === "Medium").length;
  const hardSolved = solvedProblemsList.filter((p) => p.difficulty === "Hard").length;

  const totalEasy = allProblems.filter((p) => p.difficulty === "Easy").length || 1;
  const totalMedium = allProblems.filter((p) => p.difficulty === "Medium").length || 1;
  const totalHard = allProblems.filter((p) => p.difficulty === "Hard").length || 1;

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] px-4 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* User Banner Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#161b22] border border-[#30363d] shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-2xl font-black text-white shadow-xl shadow-orange-500/20 shrink-0">
              {user?.username?.[0]?.toUpperCase() || "U"}
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {user?.username}
                </h1>
                {user?.role === "admin" && (
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Admin
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-gray-500" />
                  {user?.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  Joined CodeArena
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t md:border-t-0 border-[#30363d] pt-4 md:pt-0">
            <div className="px-5 py-3 rounded-2xl bg-[#0d1117] border border-[#30363d] text-center">
              <span className="text-xs font-bold text-gray-400 block">Total Submissions</span>
              <span className="text-xl font-extrabold text-white mt-0.5 block">
                {user?.totalSubmissions || submissions.length || 0}
              </span>
            </div>
          </div>
        </div>

        {/* Analytics Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Solved Overview Card */}
          <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                Solved Problems
              </h3>
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>

            <div className="my-2">
              <div className="text-4xl font-black text-white">
                {solvedProblemsList.length}{" "}
                <span className="text-sm font-normal text-gray-400">/ {allProblems.length}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Total problems solved successfully</p>
            </div>

            <div className="w-full h-2 rounded-full bg-[#0d1117] overflow-hidden mt-4">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    allProblems.length > 0
                      ? Math.round((solvedProblemsList.length / allProblems.length) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Difficulty Solved Bars */}
          <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] md:col-span-2 shadow-xl space-y-4">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
              Difficulty Breakdown
            </h3>

            <div className="space-y-3">
              {/* Easy */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-emerald-400">Easy</span>
                  <span className="text-gray-300">
                    {easySolved} / {totalEasy}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#0d1117] overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${Math.round((easySolved / totalEasy) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Medium */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-amber-400">Medium</span>
                  <span className="text-gray-300">
                    {mediumSolved} / {totalMedium}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#0d1117] overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${Math.round((mediumSolved / totalMedium) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Hard */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-rose-400">Hard</span>
                  <span className="text-gray-300">
                    {hardSolved} / {totalHard}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#0d1117] overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full"
                    style={{ width: `${Math.round((hardSolved / totalHard) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Solved Problems List */}
        <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] shadow-xl space-y-4">
          <h3 className="text-base font-extrabold text-white">Solved Problems List</h3>

          {solvedProblemsList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {solvedProblemsList.map((prob) => (
                <Link
                  key={prob._id}
                  to={`/problems/${prob._id}`}
                  className="p-3.5 rounded-xl bg-[#0d1117] hover:bg-[#1c2128] border border-[#30363d] hover:border-emerald-500/40 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-white group-hover:text-emerald-300 truncate max-w-[160px]">
                      {prob.title}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-gray-400">
                    {prob.difficulty}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-gray-500">
              No problems solved yet. Pick a problem from the Problem Set to get started!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
