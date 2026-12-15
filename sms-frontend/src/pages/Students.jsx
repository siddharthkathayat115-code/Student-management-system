
import { useEffect, useState } from "react";
import api from "../api/axios";

function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await api.get("/students");
            setStudents(response.data.students || []);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load students."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            name: "",
            email: "",
            password: ""
        });
        setEditingId(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const name = formData.name.trim();
        const email = formData.email.trim().toLowerCase();

        if (!name || !email) {
            setError("Please enter both name and email.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            if (editingId) {
                await api.put(`/students/${editingId}`, {
                    name,
                    email
                });
                setMessage("Student updated successfully.");
            } else {
                if (formData.password.length < 8) {
                    setError("Password must be at least 8 characters.");
                    return;
                }

                await api.post("/students", {
                    name,
                    email,
                    password: formData.password
                });

                setMessage("Student added successfully.");
            }

            resetForm();
            await fetchStudents();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save student."
            );
        }
    };

    const handleEdit = (student) => {
        setEditingId(student.id);
        setFormData({
            name: student.name,
            email: student.email,
            password: ""
        });
        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            await api.delete(`/students/${id}`);
            setMessage("Student deleted successfully.");
            setError("");
            await fetchStudents();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete student."
            );
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.heading}>Student Management</h1>
                    <p style={styles.subtitle}>
                        Add, view, update and delete student records.
                    </p>
                </div>

                <button
                    style={styles.addButton}
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                        setError("");
                        setMessage("");
                    }}
                >
                    + Add Student
                </button>
            </div>

            {message && <p style={styles.success}>{message}</p>}
            {error && <p style={styles.error}>{error}</p>}

            {showForm && (
                <div style={styles.formCard}>
                    <h2>{editingId ? "Edit Student" : "Add New Student"}</h2>

                    <form onSubmit={handleSubmit}>
                        <div style={styles.field}>
                            <label>Student Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter student name"
                                required
                            />
                        </div>

                        <div style={styles.field}>
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                            />
                        </div>

                        {!editingId && (
                            <div style={styles.field}>
                                <label>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 8 characters"
                                    minLength="8"
                                    required
                                />
                            </div>
                        )}

                        <button type="submit" style={styles.addButton}>
                            {editingId ? "Update Student" : "Save Student"}
                        </button>

                        <button
                            type="button"
                            style={styles.cancelButton}
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}

            <div style={styles.tableCard}>
                <h2>Registered Students</h2>

                {loading ? (
                    <p>Loading students...</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>ID</th>
                                    <th style={styles.th}>Name</th>
                                    <th style={styles.th}>Email</th>
                                    <th style={styles.th}>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {students.length > 0 ? (
                                    students.map((student) => (
                                        <tr key={student.id}>
                                            <td style={styles.td}>{student.id}</td>
                                            <td style={styles.td}>{student.name}</td>
                                            <td style={styles.td}>{student.email}</td>
                                            <td style={styles.td}>
                                                <button
                                                    style={styles.editButton}
                                                    onClick={() => handleEdit(student)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    style={styles.deleteButton}
                                                    onClick={() => handleDelete(student.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" style={styles.empty}>
                                            No students found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: "30px",
        maxWidth: "1200px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif"
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "25px"
    },
    heading: {
        marginBottom: "5px",
        color: "#1e293b"
    },
    subtitle: {
        color: "#64748b"
    },
    addButton: {
        background: "#2563eb",
        color: "white",
        border: "none",
        padding: "11px 18px",
        borderRadius: "6px",
        cursor: "pointer"
    },
    cancelButton: {
        marginLeft: "10px",
        padding: "11px 18px",
        cursor: "pointer"
    },
    formCard: {
        background: "white",
        padding: "22px",
        borderRadius: "10px",
        marginBottom: "25px",
        border: "1px solid #e2e8f0"
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: "7px",
        marginBottom: "16px"
    },
    tableCard: {
        background: "white",
        padding: "22px",
        borderRadius: "10px",
        border: "1px solid #e2e8f0"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    th: {
        padding: "13px",
        background: "#f1f5f9",
        borderBottom: "1px solid #e2e8f0"
    },
    td: {
        padding: "13px",
        borderBottom: "1px solid #e2e8f0"
    },
    editButton: {
        background: "#0d9488",
        color: "white",
        border: "none",
        padding: "7px 12px",
        borderRadius: "4px",
        cursor: "pointer",
        marginRight: "8px"
    },
    deleteButton: {
        background: "#dc2626",
        color: "white",
        border: "none",
        padding: "7px 12px",
        borderRadius: "4px",
        cursor: "pointer"
    },
    success: {
        background: "#dcfce7",
        color: "#166534",
        padding: "12px",
        borderRadius: "6px"
    },
    error: {
        background: "#fee2e2",
        color: "#991b1b",
        padding: "12px",
        borderRadius: "6px"
    },
    empty: {
        padding: "20px",
        textAlign: "center",
        color: "#64748b"
    }
};

export default Students;
