import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Circle, ArrowRight } from "lucide-react";

const ProblemCard = ({ problem, index, isSolved }) => {
  const getDifficultyColor = (diff) => {
    switch (diff) {
      case "Easy":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Medium":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "Hard":
        return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      default:
        return "text-gray-400 bg-gray-500/10 border-gray-500/20";
    }
  };

  return (
    <div className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] hover:border-orange-500/40 transition-all duration-200 gap-4 shadow-sm hover:shadow-md">
      {/* Left: Status, Number, Title & Tags */}
      <div className="flex items-start sm:items-center gap-3.5">
        {/* Solved Status Indicator */}
        <div className="pt-0.5 sm:pt-0">
          {isSolved ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/10 stroke-[2.5]" />
          ) : (
            <Circle className="w-5 h-5 text-gray-600 stroke-[1.5]" />
          )}
        </div>

        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-mono font-bold text-gray-500">
              #{index ? String(index).padStart(2, "0") : problem._id?.slice(-3)}
            </span>
            <Link
              to={`/problems/${problem._id}`}
              className="text-base font-bold text-white group-hover:text-orange-400 transition-colors"
            >
              {problem.title}
            </Link>
          </div>

          {/* Topic Tags */}
          {problem.tags && problem.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {problem.tags.slice(0, 4).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#21262d] text-gray-400 border border-[#30363d]"
                >
                  {tag}
                </span>
              ))}
              {problem.tags.length > 4 && (
                <span className="text-[11px] text-gray-500 font-medium">
                  +{problem.tags.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Difficulty & Solve CTA */}
      <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-[#30363d] pt-3 sm:pt-0">
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(
            problem.difficulty
          )}`}
        >
          {problem.difficulty}
        </span>

        <Link
          to={`/problems/${problem._id}`}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#21262d] hover:bg-orange-500 text-xs font-bold text-gray-200 hover:text-white transition-all shadow-sm group-hover:translate-x-0.5"
        >
          <span>Solve</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default ProblemCard;
