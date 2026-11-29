import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Terminal,
  Cpu,
  Zap
} from "lucide-react";

const SubmissionResult = ({ submission, onClose }) => {
  if (!submission) return null;

  const { status, testCasesPassed, totalTestCases, executionTime, errorMessage } = submission;
  const isAccepted = status === "Accepted";

  useEffect(() => {
    if (isAccepted) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#22c55e", "#f97316", "#3b82f6", "#eab308"],
      });
    }
  }, [isAccepted]);

  const getStatusConfig = (st) => {
    switch (st) {
      case "Accepted":
        return {
          title: "Accepted",
          color: "text-emerald-400",
          bgColor: "bg-emerald-500/10",
          borderColor: "border-emerald-500/30",
          icon: <CheckCircle className="w-8 h-8 text-emerald-400 stroke-[2.5]" />,
        };
      case "Wrong Answer":
        return {
          title: "Wrong Answer",
          color: "text-rose-400",
          bgColor: "bg-rose-500/10",
          borderColor: "border-rose-500/30",
          icon: <XCircle className="w-8 h-8 text-rose-400 stroke-[2.5]" />,
        };
      case "Compilation Error":
        return {
          title: "Compilation Error",
          color: "text-amber-400",
          bgColor: "bg-amber-500/10",
          borderColor: "border-amber-500/30",
          icon: <Terminal className="w-8 h-8 text-amber-400 stroke-[2.5]" />,
        };
      case "Time Limit Exceeded":
        return {
          title: "Time Limit Exceeded",
          color: "text-amber-400",
          bgColor: "bg-amber-500/10",
          borderColor: "border-amber-500/30",
          icon: <Clock className="w-8 h-8 text-amber-400 stroke-[2.5]" />,
        };
      default:
        return {
          title: st || "Runtime Error",
          color: "text-rose-400",
          bgColor: "bg-rose-500/10",
          borderColor: "border-rose-500/30",
          icon: <AlertTriangle className="w-8 h-8 text-rose-400 stroke-[2.5]" />,
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <div className={`p-5 rounded-xl border ${config.bgColor} ${config.borderColor} shadow-2xl transition-all my-4`}>
      {/* Header Banner */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          {config.icon}
          <div>
            <h3 className={`text-2xl font-extrabold ${config.color} tracking-tight`}>
              {config.title}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Judged synchronously by CodeArena sandbox engine
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#21262d] hover:bg-[#30363d] text-gray-300 transition-colors"
          >
            Dismiss
          </button>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        <div className="p-3 rounded-lg bg-[#0d1117]/80 border border-[#30363d] flex items-center gap-3">
          <Zap className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="text-[11px] text-gray-400 font-medium block">Test Cases Passed</span>
            <span className="text-base font-bold text-white">
              {testCasesPassed} / {totalTestCases}
            </span>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#0d1117]/80 border border-[#30363d] flex items-center gap-3">
          <Clock className="w-5 h-5 text-amber-400" />
          <div>
            <span className="text-[11px] text-gray-400 font-medium block">Execution Time</span>
            <span className="text-base font-bold text-white">
              {executionTime !== null && executionTime !== undefined ? `${executionTime} ms` : "N/A"}
            </span>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#0d1117]/80 border border-[#30363d] flex items-center gap-3 col-span-2 sm:col-span-1">
          <Cpu className="w-5 h-5 text-blue-400" />
          <div>
            <span className="text-[11px] text-gray-400 font-medium block">Language</span>
            <span className="text-base font-bold text-white capitalize">
              {submission.language || "cpp"}
            </span>
          </div>
        </div>
      </div>

      {/* Error Output Console */}
      {errorMessage && (
        <div className="mt-4">
          <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5 mb-1.5">
            <Terminal className="w-3.5 h-3.5" /> Compiler / Error Logs:
          </span>
          <pre className="p-3.5 rounded-lg bg-[#0d1117] border border-rose-500/20 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap max-h-48">
            {errorMessage}
          </pre>
        </div>
      )}
    </div>
  );
};

export default SubmissionResult;
