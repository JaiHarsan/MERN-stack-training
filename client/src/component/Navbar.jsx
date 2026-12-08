import React from "react";
import { Link, useLocation } from "react-router-dom";
import { IconGraduationCap, IconMenu, IconSparkles, IconUserPlus } from "./Icons";

function Navbar({ onMenuClick }) {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Open navigation menu"
        >
          <IconMenu className="w-5 h-5" />
        </button>

        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <IconGraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="block text-sm sm:text-base font-semibold text-slate-900 tracking-tight truncate">
              EduPulse
            </span>
            <span className="hidden sm:block text-xs text-slate-500 leading-none">
              Student Management System
            </span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Link
          to="/ai"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            location.pathname === "/ai"
              ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent"
          }`}
        >
          <IconSparkles className="w-4 h-4 text-indigo-600" />
          <span className="hidden sm:inline">AI Assistant</span>
        </Link>

        <Link
          to="/register"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-xs"
        >
          <IconUserPlus className="w-4 h-4" />
          <span>Register</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
