import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import { validateCourseName, validateCourseCode, onlyErrors } from "../utils/validators";
import { formatDateTime, getErrorMessage } from "../utils/format";

const emptyForm = { course_name: "", course_code: "", description: "" };

// RBAC: admin = create, read, update, delete. student = read only.
export default function Courses() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // READ
  const loadCourses = async () => {
    try {
      const res = await api.get("/courses");
      setCourses(res.data.courses || []);
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err, "Could not load courses") });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCourses(); }, []);

  const openAdd = () => {
    setForm(emptyForm);
    setErrors({});
    setFormError("");
    setModal({ mode: "add" });
  };

  const openEdit = (c) => {
    setForm({ course_name: c.course_name, course_code: c.course_code, description: c.description || "" });
    setErrors({});
    setFormError("");
    setModal({ mode: "edit", id: c.id });
  };

  const closeModal = () => setModal(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // CREATE and UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const found = onlyErrors({
      course_name: validateCourseName(form.course_name),
      course_code: validateCourseCode(form.course_code),
      description: form.description.length > 1000 ? "Description must be 1000 characters or fewer" : "",
    });
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      if (modal.mode === "add") {
        await api.post("/courses", form);
        setMessage({ type: "success", text: "Course added successfully" });
      } else {
        await api.put(`/courses/${modal.id}`, form);
        setMessage({ type: "success", text: "Course updated successfully" });
      }
      closeModal();
      loadCourses();
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      setFormError(getErrorMessage(err, "Could not save the course"));
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/courses/${toDelete.id}`);
      setMessage({ type: "success", text: "Course deleted successfully" });
      setToDelete(null);
      loadCourses();
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err, "Could not delete the course") });
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const term = search.trim().toLowerCase();
  const visible = courses.filter(
    (c) => c.course_name.toLowerCase().includes(term) || c.course_code.toLowerCase().includes(term)
  );

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="welcome">{isAdmin ? "Courses" : "My Courses"}</h1>
          <p className="muted">{isAdmin ? "Add, edit and delete courses." : "Courses available in your institution."}</p>
        </div>
        {isAdmin && <button className="btn btn-primary" onClick={openAdd}>+ Add Course</button>}
      </div>

      {message.text && (
        <div className={message.type === "success" ? "toast toast-success" : "alert"} role="status">
          {message.text}
        </div>
      )}

      <div className="panel">
        <div className="toolbar">
          <input className="search" placeholder="Search by course name or code" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search courses" />
          <span className="muted">Showing {visible.length} of {courses.length} courses</span>
        </div>

        <table>
          <thead>
            <tr>
              <th>Code</th><th>Course name</th><th>Description</th><th>Created</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={isAdmin ? 5 : 4}>Loading...</td></tr>}
            {!loading && visible.length === 0 && <tr><td colSpan={isAdmin ? 5 : 4}>No courses found.</td></tr>}
            {visible.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.course_code}</strong></td>
                <td>{c.course_name}</td>
                <td>{c.description || "-"}</td>
                <td>{formatDateTime(c.created_at)}</td>
                {isAdmin && (
                  <td className="actions">
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(c)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => setToDelete(c)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal.mode === "add" ? "Add Course" : "Edit Course"} onClose={closeModal}>
          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            {formError && <div className="alert" role="alert">{formError}</div>}

            <label htmlFor="c-name">Course name</label>
            <input id="c-name" name="course_name" value={form.course_name} onChange={handleChange} aria-invalid={Boolean(errors.course_name)} />
            {errors.course_name && <span className="field-error">{errors.course_name}</span>}

            <label htmlFor="c-code">Course code</label>
            <input id="c-code" name="course_code" placeholder="e.g. ST5007CEM" value={form.course_code} onChange={handleChange} aria-invalid={Boolean(errors.course_code)} />
            {errors.course_code && <span className="field-error">{errors.course_code}</span>}

            <label htmlFor="c-desc">Description (optional)</label>
            <textarea id="c-desc" name="description" rows="3" value={form.description} onChange={handleChange} aria-invalid={Boolean(errors.description)} />
            {errors.description && <span className="field-error">{errors.description}</span>}

            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete course"
          message={`Are you sure you want to delete ${toDelete.course_code} - ${toDelete.course_name}?`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}
