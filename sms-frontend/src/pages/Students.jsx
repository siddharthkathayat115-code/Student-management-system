import { useEffect, useState } from "react";
import api from "../api/axios";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import { validateName, validateEmail, validatePassword, validatePhone, onlyErrors } from "../utils/validators";
import { formatDateTime, formatStudentId, getErrorMessage } from "../utils/format";

const emptyForm = { name: "", email: "", phone: "", password: "" };

// Admin only: full CRUD for students
export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const [modal, setModal] = useState(null); // null | { mode: "add" | "edit", id }
  const [photo, setPhoto] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // READ
  const loadStudents = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data.students || []);
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err, "Could not load students") });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStudents(); }, []);

  const openAdd = () => {
    setForm(emptyForm);
    setPhoto(null);
    setErrors({});
    setFormError("");
    setModal({ mode: "add" });
  };

  const openEdit = (s) => {
    setForm({ name: s.name, email: s.email, phone: s.phone || "", password: "" });
    setErrors({});
    setFormError("");
    setModal({ mode: "edit", id: s.id });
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
    const isAdd = modal.mode === "add";

    const found = onlyErrors({
      name: validateName(form.name),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      password: isAdd ? validatePassword(form.password) : "",
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    if (isAdd && !photo) return setFormError("A profile picture is required");

    setSaving(true);
    try {
      if (isAdd) {
        const data = new FormData();
        Object.entries(form).forEach(([k, v]) => data.append(k, v));
        data.append("profilePicture", photo);
        await api.post("/students", data);
        setMessage({ type: "success", text: "Student added successfully" });
      } else {
        await api.put(`/students/${modal.id}`, { name: form.name, email: form.email, phone: form.phone });
        setMessage({ type: "success", text: "Student updated successfully" });
      }
      closeModal();
      loadStudents();
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      setFormError(getErrorMessage(err, "Could not save the student"));
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/students/${toDelete.id}`);
      setMessage({ type: "success", text: "Student deleted successfully" });
      setToDelete(null);
      loadStudents();
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err, "Could not delete the student") });
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const term = search.trim().toLowerCase();
  const visible = students.filter(
    (s) =>
      s.name.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term) ||
      formatStudentId(s.id).toLowerCase().includes(term)
  );

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="welcome">Students</h1>
          <p className="muted">View and manage all student records.</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Student</button>
      </div>

      {message.text && (
        <div className={message.type === "success" ? "toast toast-success" : "alert"} role="status">
          {message.text}
        </div>
      )}

      <div className="panel">
        <div className="toolbar">
          <input className="search" placeholder="Search by name, email or ID" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search students" />
          <span className="muted">Showing {visible.length} of {students.length} students</span>
        </div>

        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Registered</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan="6">Loading...</td></tr>}
            {!loading && visible.length === 0 && <tr><td colSpan="6">No students found.</td></tr>}
            {visible.map((s) => (
              <tr key={s.id}>
                <td>{formatStudentId(s.id)}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.phone || "-"}</td>
                <td>{formatDateTime(s.created_at)}</td>
                <td className="actions">
                  <button className="btn btn-outline btn-sm" onClick={() => openEdit(s)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => setToDelete(s)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal.mode === "add" ? "Add Student" : "Edit Student"} onClose={closeModal}>
          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            {formError && <div className="alert" role="alert">{formError}</div>}

            <label htmlFor="s-name">Full Name</label>
            <input id="s-name" name="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
            {errors.name && <span className="field-error">{errors.name}</span>}

            <label htmlFor="s-email">Email</label>
            <input id="s-email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
            {errors.email && <span className="field-error">{errors.email}</span>}

            <label htmlFor="s-phone">Phone (optional)</label>
            <input id="s-phone" name="phone" value={form.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} />
            {errors.phone && <span className="field-error">{errors.phone}</span>}

            {modal.mode === "add" && (
              <>
                <label htmlFor="s-password">Password</label>
                <input id="s-password" name="password" type="password" value={form.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} />
                {errors.password && <span className="field-error">{errors.password}</span>}
                <label htmlFor="s-photo">Profile picture</label>
                <input id="s-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhoto(e.target.files[0] || null)} />
                <span className="hint">At least 6 characters, with a letter and a number.</span>
              </>
            )}

            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete student"
          message={`Are you sure you want to delete ${toDelete.name}? This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}
