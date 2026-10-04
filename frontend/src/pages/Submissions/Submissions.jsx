import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { submissionApi } from "../../services/submissionApi";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/Loader/Loader";
import { History, CheckCircle2, XCircle, Clock, Terminal, AlertCircle, ArrowRight } from "lucide-react";

const Submissions = () => {
  const { isAuthenticated } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await submissionApi.getMySubmissions();
        if (data.success && data.submissions) {
          setSubmissions(data.submissions);
        }
      } catch (err) {
        setError(err.message || "Failed to load submission history.");
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <History className="w-12 h-12 text-gray-600 mb-3" />
        <h2 className="text-xl font-bold text-white">Sign In Required</h2>
        <p className="text-xs text-gray-400 mt-1 mb-6">
          Please log in to view your complete problem submission history.
        </p>
        <Link to="/login" className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs">
          Sign In Now
        </Link>
      </div>
    );
  }

  if (loading) {
    return <Loader message="Fetching your submission history..." />;
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] px-4 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-[#30363d] pb-6">
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <History className="w-8 h-8 text-orange-400" />
            <span>Submissions History</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Review all past judge evaluations, execution times, and status metrics.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Submissions Table */}
        {submissions.length > 0 ? (
          <div className="rounded-2xl bg-[#161b22] border border-[#30363d] overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#21262d] text-gray-400 font-bold border-b border-[#30363d] uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Problem</th>
                    <th className="py-3.5 px-4">Language</th>
                    <th className="py-3.5 px-4">Runtime</th>
                    <th className="py-3.5 px-4">Submitted At</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#30363d]">
                  {submissions.map((sub) => (
                    <tr key={sub._id} className="hover:bg-[#1c2128] transition-colors">
                      {/* Status */}
                      <td className="py-4 px-4 font-bold">
                        <div className="flex items-center gap-2">
                          {sub.status === "Accepted" ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                          <span
                            className={
                              sub.status === "Accepted" ? "text-emerald-400" : "text-rose-400"
                            }
                          >
                            {sub.status}
                          </span>
                        </div>
                      </td>

                      {/* Problem Title */}
                      <td className="py-4 px-4 font-semibold text-white">
                        {sub.problem?.title || "Problem"}
                      </td>

                      {/* Language */}
                      <td className="py-4 px-4 font-mono uppercase text-gray-400">
                        {sub.language || "cpp"}
                      </td>

                      {/* Execution Time */}
                      <td className="py-4 px-4 font-mono text-gray-300">
                        {sub.executionTime !== null ? `${sub.executionTime} ms` : "N/A"}
                      </td>

                      {/* Submitted At */}
                      <td className="py-4 px-4 text-gray-400">
                        {new Date(sub.createdAt).toLocaleString()}
                      </td>

                      {/* View Action */}
                      <td className="py-4 px-4 text-right">
                        <Link
                          to={`/problems/${sub.problem?._id || sub.problem}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#21262d] hover:bg-orange-500 text-xs font-bold text-gray-200 hover:text-white transition-all"
                        >
                          <span>Re-solve</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 p-8 rounded-2xl bg-[#161b22] border border-[#30363d]">
            <History className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No submissions yet</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto mb-6">
              You haven't submitted any solutions to problems yet. Select a problem and hit Submit!
            </p>
            <Link to="/problems" className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs">
              Go to Problems Explorer
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Submissions;
