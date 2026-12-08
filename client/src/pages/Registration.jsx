import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerStudent } from "../services/StudentApi";
import { useToast } from "../component/ToastProvider";
import { IconUserPlus } from "../component/Icons";

function Register() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    age: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      console.log("Sending data:", form);
      const response = await registerStudent(form);
      console.log("Registration successful:", response);

      showToast("Student registered successfully!", "success");

      setForm({
        name: "",
        email: "",
        department: "",
        age: "",
        password: "",
      });
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again.";
      console.error("Registration error:", error.response?.data || error.message);
      setErrorMessage(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center py-6">
      <div className="w-full max-w-lg bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <IconUserPlus className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Student Registration
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Create a new student profile in the portal
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="reg-name"
                className="block text-xs font-medium text-slate-700"
              >
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="reg-name"
                type="text"
                name="name"
                placeholder="e.g. Priya Nair"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-email"
                className="block text-xs font-medium text-slate-700"
              >
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="reg-email"
                type="email"
                name="email"
                placeholder="priya@university.edu"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-department"
                className="block text-xs font-medium text-slate-700"
              >
                Department <span className="text-rose-500">*</span>
              </label>
              <input
                id="reg-department"
                type="text"
                name="department"
                placeholder="e.g. CSE, ECE, IT"
                value={form.department}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-age"
                className="block text-xs font-medium text-slate-700"
              >
                Age <span className="text-rose-500">*</span>
              </label>
              <input
                id="reg-age"
                type="number"
                name="age"
                placeholder="e.g. 20"
                value={form.age}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-password"
              className="block text-xs font-medium text-slate-700"
            >
              Password <span className="text-rose-500">*</span>
            </label>
            <input
              id="reg-password"
              type="password"
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-10 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 transition-colors shadow-2xs"
          >
            {submitting ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
