import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { formatDateTime, formatStudentId } from "../utils/format";

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Both roles can read courses
    api.get("/courses").then((res) => setCourses(res.data.courses || [])).catch(() => {});
    // Only an admin is allowed to read the students list
    if (isAdmin) {
      api.get("/students").then((res) => setStudents(res.data.students || [])).catch(() => {});
    }
  }, [isAdmin]);

  const created = user.createdAt || user.created_at;

  return (
    <>
      <h1 className="welcome">Welcome, {user.name} 👋</h1>
      <p className="muted">
        {isAdmin ? "Manage students, courses and system activities." : "View your courses, assignments and attendance."}
      </p>

      {/* Name, role and created date and time */}
      <div className="stats">
        <div className="stat"><span className="stat-icon blue">👤</span><div><small>Name</small><strong>{user.name}</strong></div></div>
        <div className="stat"><span className="stat-icon green">🛡️</span><div><small>Role</small><strong>{isAdmin ? "Admin" : "Student"}</strong></div></div>
        <div className="stat wide"><span className="stat-icon orange">🕒</span><div><small>Account created</small><strong>{formatDateTime(created)}</strong></div></div>
      </div>

      {isAdmin ? (
        <>
          <div className="stats">
            <div className="stat"><span className="stat-icon blue">👥</span><div><small>Total Students</small><strong>{students.length}</strong></div></div>
            <div className="stat"><span className="stat-icon green">📘</span><div><small>Total Courses</small><strong>{courses.length}</strong></div></div>
            <div className="stat"><span className="stat-icon orange">➕</span><div><small>New Students</small><strong>{Math.min(students.length, 5)}</strong></div></div>
            <div className="stat"><span className="stat-icon purple">📊</span><div><small>Reports</small><strong>13</strong></div></div>
          </div>

          <div className="panel">
            <h3>Recent Students</h3>
            <table>
              <thead><tr><th>Student ID</th><th>Name</th><th>Email</th><th>Registered</th></tr></thead>
              <tbody>
                {students.length === 0 && <tr><td colSpan="4">No students registered yet.</td></tr>}
                {[...students].reverse().slice(0, 5).map((s) => (
                  <tr key={s.id}>
                    <td>{formatStudentId(s.id)}</td><td>{s.name}</td><td>{s.email}</td><td>{formatDateTime(s.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="stats">
            <div className="stat"><span className="stat-icon blue">📘</span><div><small>Available Courses</small><strong>{courses.length}</strong></div></div>
            <div className="stat"><span className="stat-icon green">📝</span><div><small>Assignments</small><strong>30</strong></div></div>
            <div className="stat"><span className="stat-icon purple">✅</span><div><small>Completed</small><strong>15</strong></div></div>
            <div className="stat"><span className="stat-icon orange">📊</span><div><small>Attendance</small><strong>99%</strong></div></div>
          </div>

          <div className="panel">
            <div className="panel-head"><h3>Recent announcements</h3></div>
            <div className="announce"><span>📢</span><div><b>Semester Exam Schedule</b><p>The semester exam schedule has been released. Please check your email.</p></div><time>08 May 2026</time></div>
            <div className="announce"><span>📢</span><div><b>New Course Materials</b><p>Study materials for Database Systems have been uploaded.</p></div><time>05 May 2026</time></div>
          </div>
        </>
      )}
      <p className="note">Students, courses and account details are live. Reports, assignments, attendance and announcements are sample data until those modules are built.</p>
    </>
  );
}
