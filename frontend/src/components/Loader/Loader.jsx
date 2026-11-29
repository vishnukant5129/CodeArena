import React from "react";
import { Code2 } from "lucide-react";

const Loader = ({ message = "Loading CodeArena environment..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-xl shadow-orange-500/30 animate-pulse">
          <Code2 className="w-8 h-8 stroke-[2.5]" />
        </div>
        <div className="absolute -inset-2 rounded-2xl bg-orange-500/20 blur-xl animate-ping -z-10" />
      </div>
      <h3 className="text-lg font-bold text-white tracking-wide">{message}</h3>
      <p className="text-sm text-gray-400 mt-1">Fetching latest problem data & compiler tools</p>
    </div>
  );
};

export default Loader;
