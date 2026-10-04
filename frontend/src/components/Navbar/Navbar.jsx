import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Code2,
  CheckCircle2,
  Flame,
  User,
  LogOut,
  ShieldCheck,
  Trophy,
  BookOpen,
  History,
  Menu,
  X,
  ChevronDown
} from "lucide-react";

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path || (path !== "/" && location.pathname.startsWith(path));
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#161b22]/90 backdrop-blur-md border-b border-[#30363d] px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Brand Logo & Main Nav */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Code2 className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-orange-400 transition-colors">
              Veet<span className="text-orange-500">code</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/problems"
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isActive("/problems")
                  ? "bg-[#21262d] text-orange-400 border border-orange-500/30 shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-[#21262d]/60"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Problems
            </Link>

            <Link
              to="/submissions"
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isActive("/submissions")
                  ? "bg-[#21262d] text-orange-400 border border-orange-500/30 shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-[#21262d]/60"
              }`}
            >
              <History className="w-4 h-4" />
              Submissions
            </Link>

            <Link
              to="/contest"
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isActive("/contest")
                  ? "bg-[#21262d] text-orange-400 border border-orange-500/30 shadow-sm"
                  : "text-gray-300 hover:text-white hover:bg-[#21262d]/60"
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              Contest
            </Link>
          </div>
        </div>

        {/* Right: User Stats & Auth Actions */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              {/* Solved Problems Counter */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#21262d]/80 border border-[#30363d] text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{user?.solvedProblems?.length || 0} Solved</span>
              </div>

              {/* Admin Portal Quick Link */}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 text-xs font-semibold transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin
                </Link>
              )}

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-sm text-gray-200 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-xs font-bold text-white">
                    {user?.username?.[0]?.toUpperCase() || "U"}
                  </div>
                  <span className="font-semibold max-w-[100px] truncate">{user?.username}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-xl bg-[#161b22] border border-[#30363d] shadow-2xl py-2 z-50 text-sm">
                    <div className="px-4 py-2 border-b border-[#30363d]">
                      <p className="text-xs text-gray-400">Signed in as</p>
                      <p className="font-semibold text-white truncate">{user?.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-gray-300 hover:text-white hover:bg-[#21262d]"
                    >
                      <User className="w-4 h-4 text-orange-400" />
                      Profile & Analytics
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-purple-400 hover:bg-purple-500/10"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Admin Dashboard
                      </Link>
                    )}

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-rose-400 hover:bg-rose-500/10 text-left border-t border-[#30363d] mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-1.5 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 rounded-lg shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-[#30363d] space-y-2">
          <Link
            to="/problems"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-[#21262d]"
          >
            Problems
          </Link>
          <Link
            to="/submissions"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-[#21262d]"
          >
            Submissions
          </Link>
          <Link
            to="/contest"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-[#21262d]"
          >
            Contest
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-orange-400 hover:bg-[#21262d]"
              >
                Profile & Stats
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-purple-400 hover:bg-[#21262d]"
                >
                  Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-rose-400 hover:bg-rose-500/10"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-2 rounded-lg border border-[#30363d] text-gray-200"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-2 rounded-lg bg-orange-500 text-white font-semibold"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
