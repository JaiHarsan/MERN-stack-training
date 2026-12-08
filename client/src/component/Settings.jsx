import React from "react";
import { Link } from "react-router-dom";
import { IconSettings } from "./Icons";

const Settings = () => {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Application environment and quick navigation links.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs divide-y divide-slate-200">
        <div className="p-5 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <IconSettings className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Backend API Endpoint
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Configured to connect to{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
                http://localhost:5000
              </code>
            </p>
          </div>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Account Access
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Sign in or register a new student account.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-xs font-medium text-white hover:bg-indigo-700"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
