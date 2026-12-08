import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import socket from "@/services/Socket";
import { getStudents } from "@/services/StudentApi";
import {
  IconArrowRight,
  IconBuilding,
  IconGraduationCap,
  IconSparkles,
  IconUserPlus,
  IconUsers,
} from "../component/Icons";

function DashBoard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [socketStatus, setSocketStatus] = useState(
    socket.connected ? "connected" : "connecting"
  );

  useEffect(() => {
    const onConnect = () => {
      console.log("connected to server : ", socket.id);
      setSocketStatus("connected");
    };
    const onConnectError = (err) => {
      console.log("connection error : ", err.message);
      setSocketStatus("disconnected");
    };
    const onDisconnect = () => {
      setSocketStatus("disconnected");
    };

    socket.on("connect", onConnect);
    socket.on("connect_error", onConnectError);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onConnectError);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const loadStudents = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getStudents();
        if (mounted) {
          setStudents(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load student statistics from the server."
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    loadStudents();
    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = students.length;
    const deptCounts = {};
    let ageSum = 0;
    let ageCount = 0;

    students.forEach((s) => {
      const dept = (s.department || "Unassigned").trim();
      deptCounts[dept] = (deptCounts[dept] || 0) + 1;
      if (typeof s.age === "number" && !Number.isNaN(s.age)) {
        ageSum += s.age;
        ageCount += 1;
      }
    });

    const departments = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]);
    const avgAge = ageCount > 0 ? (ageSum / ageCount).toFixed(1) : "—";

    return {
      total,
      departmentCount: departments.length,
      departments,
      avgAge,
    };
  }, [students]);

  const recentStudents = useMemo(() => {
    return [...students].slice(-5).reverse();
  }, [students]);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Dashboard
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                socketStatus === "connected"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : socketStatus === "connecting"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  socketStatus === "connected"
                    ? "bg-emerald-500"
                    : socketStatus === "connecting"
                    ? "bg-amber-500"
                    : "bg-slate-400"
                }`}
              />
              {socketStatus === "connected"
                ? "Live Connected"
                : socketStatus === "connecting"
                ? "Connecting"
                : "Server Offline"}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Overview of enrolled students, departments, and academic tools.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/ai"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <IconSparkles className="w-4 h-4 text-indigo-600" />
            <span>Ask AI Assistant</span>
          </Link>
          <Link
            to="/student"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-700 transition-colors shadow-2xs"
          >
            <IconUsers className="w-4 h-4" />
            <span>Manage Students</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Students
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <IconUsers className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-semibold text-slate-900">
            {loading ? "—" : stats.total}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Registered in database
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Departments
            </span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <IconBuilding className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-semibold text-slate-900">
            {loading ? "—" : stats.departmentCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Active academic departments
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Average Age
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <IconGraduationCap className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-semibold text-slate-900">
            {loading ? "—" : stats.avgAge}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Years across all records
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Quick Registration
            </span>
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
              <IconUserPlus className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-sm font-medium text-slate-900">
            Onboard a new student
          </p>
          <Link
            to="/register"
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            <span>Open registration</span>
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Student Records */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Recent Student Records
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Latest entries retrieved from the student directory
              </p>
            </div>
            <Link
              to="/student"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 shrink-0"
            >
              <span>View all</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Loading student records...
            </div>
          ) : recentStudents.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                No student records found
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Add your first student from the Student Management page.
              </p>
              <Link
                to="/student"
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors"
              >
                Go to Students
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">Department</th>
                    <th className="px-5 py-3">Age</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {recentStudents.map((student) => (
                    <tr
                      key={student._id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {student.imageUrl ? (
                            <img
                              src={student.imageUrl}
                              alt={student.name}
                              className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs flex items-center justify-center shrink-0">
                              {student.name?.charAt(0)?.toUpperCase() || "S"}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-slate-900 truncate">
                              {student.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {student.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                          {student.department}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {student.age}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Department Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 flex flex-col">
          <h2 className="text-base font-semibold text-slate-900">
            Department Breakdown
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Distribution by academic department
          </p>

          <div className="mt-5 flex-1 space-y-3.5">
            {loading ? (
              <p className="text-sm text-slate-500">Loading departments...</p>
            ) : stats.departments.length === 0 ? (
              <p className="text-sm text-slate-500">
                No department data available yet.
              </p>
            ) : (
              stats.departments.map(([dept, count]) => {
                const pct =
                  stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={dept} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700 truncate">
                        {dept}
                      </span>
                      <span className="text-slate-500 shrink-0">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashBoard;
