import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Code2,
  Terminal,
  Cpu,
  Trophy,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Layers
} from "lucide-react";

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-4 overflow-hidden border-b border-[#30363d]/60">
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-orange-600/20 to-amber-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161b22] border border-[#30363d] text-xs font-semibold text-orange-400 mb-8 shadow-inner">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Production-Grade C++ Coding & Judging Engine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none mb-6">
            Master Data Structures & <br />
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Algorithms in C++
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed mb-10">
            Practice algorithmic challenges, test code against hidden test cases in real time with our sandboxed C++ judge engine, and elevate your coding interviews.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/problems"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-base shadow-lg shadow-orange-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>Explore Problems</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            {!isAuthenticated ? (
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-gray-200 hover:text-white font-bold text-base transition-all flex items-center justify-center gap-2"
              >
                <span>Create Account</span>
              </Link>
            ) : (
              <Link
                to="/profile"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-emerald-400 font-bold text-base transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>View My Stats</span>
              </Link>
            )}
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 p-6 rounded-2xl bg-[#161b22]/80 border border-[#30363d] shadow-xl backdrop-blur-md">
            <div>
              <span className="text-3xl font-extrabold text-white block">50+</span>
              <span className="text-xs text-gray-400 font-medium">Curated Problems</span>
            </div>
            <div>
              <span className="text-3xl font-extrabold text-orange-400 block">&lt; 100ms</span>
              <span className="text-xs text-gray-400 font-medium">Judge Latency</span>
            </div>
            <div>
              <span className="text-3xl font-extrabold text-amber-400 block">C++ 17</span>
              <span className="text-xs text-gray-400 font-medium">GCC Sandboxing</span>
            </div>
            <div>
              <span className="text-3xl font-extrabold text-emerald-400 block">100%</span>
              <span className="text-xs text-gray-400 font-medium">Real Test Cases</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">
            Engineered like LeetCode
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Everything you need for an immersive problem solving experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] hover:border-orange-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-5 group-hover:scale-110 transition-transform">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Monaco Code Editor</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Same editor engine that powers VS Code with syntax highlighting, line numbers, and custom starter code.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] hover:border-amber-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Sandboxed C++ Judge</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Submissions are compiled and run inside an isolated runner against public and hidden test cases.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d] hover:border-emerald-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Performance Metrics</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Get exact execution time in milliseconds, test case pass counts, and detailed error logs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
