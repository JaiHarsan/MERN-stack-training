import React from "react";
import { NavLink } from "react-router-dom";
import {
  IconAlertTriangle,
  IconDashboard,
  IconGraduationCap,
  IconInfo,
  IconLogin,
  IconSettings,
  IconSparkles,
  IconUserPlus,
  IconUsers,
  IconX,
} from "./Icons";

const navSections = [
  {
    label: "Workspace",
    items: [
      { to: "/", label: "Dashboard", icon: IconDashboard, end: true },
      { to: "/student", label: "Students", icon: IconUsers },
      { to: "/ai", label: "AI Assistant", icon: IconSparkles },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/login", label: "Login", icon: IconLogin },
      { to: "/register", label: "Register", icon: IconUserPlus },
    ],
  },
  {
    label: "System",
    items: [
      { to: "/about", label: "About", icon: IconInfo },
      { to: "/settings", label: "Settings", icon: IconSettings },
      { to: "/crash", label: "Error Test", icon: IconAlertTriangle },
    ],
  },
];

const Sidebar = ({ isOpen = false, onClose = () => {} }) => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
    }`;

  const renderNav = () => (
    <div className="flex flex-col h-full">
      <div className="lg:hidden flex items-center justify-between px-4 h-16 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
            <IconGraduationCap className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900">EduPulse</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          aria-label="Close navigation menu"
        >
          <IconX className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {navSections.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {section.label}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={linkClass}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
          <p className="text-xs font-medium text-slate-700">MERN Stack Portal</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Academic records &amp; AI tools
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)]">
        {renderNav()}
      </aside>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-72 max-w-[85vw] bg-white h-full shadow-xl border-r border-slate-200 flex flex-col">
            {renderNav()}
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
