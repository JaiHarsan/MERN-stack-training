import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  getStudents,
  addStudents,
  updateStudents,
  deleteStudents,
} from "../services/StudentApi";
import { useToast } from "./ToastProvider";
import {
  IconAlertTriangle,
  IconEdit,
  IconEye,
  IconPlus,
  IconSearch,
  IconTrash,
  IconUsers,
  IconX,
} from "./Icons";

const initialForm = {
  name: "",
  email: "",
  department: "",
  age: "",
};

function Student() {
  const { showToast } = useToast();
  const formRef = useRef(null);

  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");

  const [viewStudent, setViewStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // GET - Fetch all Students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setFetchError("");
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("Error fetching students: ", error);
      setFetchError(
        error.response?.data?.message ||
          "Failed to fetch students. Please ensure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // POST / PUT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const studentData = {
        ...formData,
        age: Number(formData.age),
      };

      if (editId) {
        await updateStudents(editId, studentData);
        showToast("Student updated successfully", "success");
      } else {
        await addStudents(studentData);
        showToast("Student added successfully", "success");
      }

      setFormData(initialForm);
      setEditId(null);
      fetchStudents();
    } catch (error) {
      console.log(error);
      showToast(
        error.response?.data?.message || "Something went wrong",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditId(null);
    setFormData(initialForm);
  };

  // Edit Student
  const handleEdit = (student) => {
    setFormData({
      name: student.name || "",
      email: student.email || "",
      department: student.department || "",
      age: student.age ?? "",
    });
    setEditId(student._id);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Delete Student
  const handleConfirmDelete = async () => {
    if (!deleteTarget?._id) return;
    setDeleting(true);
    try {
      await deleteStudents(deleteTarget._id);
      showToast("Student deleted successfully", "success");
      if (editId === deleteTarget._id) {
        handleCancel();
      }
      setDeleteTarget(null);
      fetchStudents();
    } catch (error) {
      console.log(error);
      showToast(
        error.response?.data?.message || "Error deleting student",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  const departments = useMemo(() => {
    const set = new Set(
      students.map((s) => s.department?.trim()).filter(Boolean)
    );
    return Array.from(set).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesDept =
        departmentFilter === "ALL" ||
        (student.department || "").trim() === departmentFilter;
      if (!matchesDept) return false;
      if (!q) return true;
      return (
        (student.name || "").toLowerCase().includes(q) ||
        (student.email || "").toLowerCase().includes(q) ||
        (student.department || "").toLowerCase().includes(q)
      );
    });
  }, [students, searchQuery, departmentFilter]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Students
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, search, inspect, and manage enrolled student records.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            handleCancel();
            formRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors shadow-2xs self-start sm:self-auto"
        >
          <IconPlus className="w-4 h-4" />
          <span>Add Student</span>
        </button>
      </div>

      {/* Add / Edit Student Form */}
      <section
        ref={formRef}
        className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {editId ? "Update Student" : "Add New Student"}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editId
                ? "Modify the selected student record below."
                : "Fill in the student details to add a new record."}
            </p>
          </div>
          {editId && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
              Editing Mode
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="student-name"
                className="block text-xs font-medium text-slate-700"
              >
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="student-name"
                type="text"
                name="name"
                placeholder="e.g. Aarav Sharma"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-email"
                className="block text-xs font-medium text-slate-700"
              >
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="student-email"
                type="email"
                name="email"
                placeholder="e.g. aarav@university.edu"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-department"
                className="block text-xs font-medium text-slate-700"
              >
                Department <span className="text-rose-500">*</span>
              </label>
              <input
                id="student-department"
                type="text"
                name="department"
                placeholder="e.g. CSE, ECE, IT"
                value={formData.department}
                onChange={handleChange}
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-age"
                className="block text-xs font-medium text-slate-700"
              >
                Age (18&ndash;50) <span className="text-rose-500">*</span>
              </label>
              <input
                id="student-age"
                type="number"
                name="age"
                placeholder="e.g. 20"
                value={formData.age}
                onChange={handleChange}
                min="18"
                max="50"
                required
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
            {editId && (
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-2xs"
            >
              {submitting
                ? editId
                  ? "Updating..."
                  : "Adding..."
                : editId
                ? "Update Student"
                : "Add Student"}
            </button>
          </div>
        </form>
      </section>

      {/* Student Directory */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Student Directory
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing {filteredStudents.length} of {students.length} records
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center">
            <div className="relative">
              <IconSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, dept..."
                aria-label="Search students"
                className="w-full sm:w-64 h-9 rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              aria-label="Filter by department"
              className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="ALL">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading / Error / Empty / Table */}
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading student records...
          </div>
        ) : fetchError ? (
          <div className="p-10 text-center">
            <div className="mx-auto w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
              <IconAlertTriangle className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-slate-900">{fetchError}</p>
            <button
              type="button"
              onClick={fetchStudents}
              className="mt-4 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
              <IconUsers className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-slate-900">
              {students.length === 0
                ? "No students added yet"
                : "No matching students found"}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {students.length === 0
                ? "Use the form above to add your first student."
                : "Try adjusting your search query or department filter."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-5 py-3">Department</th>
                    <th className="px-5 py-3">Age</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredStudents.map((student) => (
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
                          <span className="font-medium text-slate-900">
                            {student.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {student.email}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                          {student.department}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {student.age}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewStudent(student)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                            title="View details"
                          >
                            <IconEye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-indigo-600 hover:bg-indigo-50 transition-colors"
                            title="Edit student"
                          >
                            <IconEdit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(student)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Delete student"
                          >
                            <IconTrash className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-slate-200">
              {filteredStudents.map((student) => (
                <div key={student._id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {student.imageUrl ? (
                        <img
                          src={student.imageUrl}
                          alt={student.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs flex items-center justify-center shrink-0">
                          {student.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {student.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {student.email}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 shrink-0">
                      {student.department}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-slate-500">
                      Age: <strong className="text-slate-700">{student.age}</strong>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setViewStudent(student)}
                        className="px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(student)}
                        className="px-2.5 py-1.5 rounded-md text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(student)}
                        className="px-2.5 py-1.5 rounded-md text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* View Student Details Modal */}
      {viewStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[1px]">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">
                Student Details
              </h3>
              <button
                type="button"
                onClick={() => setViewStudent(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                aria-label="Close details modal"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3.5">
                {viewStudent.imageUrl ? (
                  <img
                    src={viewStudent.imageUrl}
                    alt={viewStudent.name}
                    className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-lg flex items-center justify-center shrink-0">
                    {viewStudent.name?.charAt(0)?.toUpperCase() || "S"}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-base font-semibold text-slate-900 truncate">
                    {viewStudent.name}
                  </p>
                  <p className="text-sm text-slate-500 truncate">
                    {viewStudent.email}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Department</dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {viewStudent.department}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Age</dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {viewStudent.age}
                  </dd>
                </div>
                {viewStudent.role && (
                  <div>
                    <dt className="text-xs text-slate-500">Role</dt>
                    <dd className="mt-0.5 font-medium text-slate-900 capitalize">
                      {viewStudent.role}
                    </dd>
                  </div>
                )}
                {viewStudent._id && (
                  <div className="col-span-2">
                    <dt className="text-xs text-slate-500">Student ID</dt>
                    <dd className="mt-0.5 font-mono text-xs text-slate-600 break-all">
                      {viewStudent._id}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = viewStudent;
                  setViewStudent(null);
                  handleEdit(target);
                }}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                Edit Record
              </button>
              <button
                type="button"
                onClick={() => setViewStudent(null)}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-xs font-medium text-white hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[1px]">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-sm w-full p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <IconAlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Delete Student
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Are you sure you want to remove{" "}
                  <strong className="text-slate-800">
                    {deleteTarget.name}
                  </strong>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="px-3.5 py-2 rounded-lg bg-rose-600 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Student;
