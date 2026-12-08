import React from "react";
import { IconGraduationCap, IconInfo } from "./Icons";

const About = () => {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
          About EduPulse
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Student Management System built with the MERN stack.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <IconGraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Platform Overview
            </h2>
            <p className="text-xs text-slate-500">
              MongoDB &bull; Express.js &bull; React.js &bull; Node.js
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          EduPulse provides a unified workspace for managing student records,
          viewing department distributions, authenticating student accounts, and
          interacting with the integrated Gemini AI Assistant.
        </p>

        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
          <IconInfo className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            All student records and AI queries are served by the connected
            backend API.
          </span>
        </div>
      </div>
    </div>
  );
};

export default About;
