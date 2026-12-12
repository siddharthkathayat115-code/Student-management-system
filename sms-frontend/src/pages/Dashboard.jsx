import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/DashboardLayout";

// Backend may send createdAt (Mongoose/Sequelize) or created_at (SQL)
const getCreated = (u) => u?.createdAt || u?.created_at;

function formatDateTime(value) {
  if (!value) return "Not available";
  const d = new Date(value);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) +
    ", " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

export default function Dashboard() {
  const { user, updateUser, logout } = useAuth();
  const [loading, setLoading] = useState(!user);
  const navigate = useNavigate();

  // Get the latest user from the backend: GET /auth/me
  useEffect(() => {
    api.get("/auth/me")
      .then((res) => updateUser(res.data.user || res.data))
      .catch(() => {
        logout();
        navigate("/login");
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line
  }, []);

  if (loading || !user) return <p className="loading">Loading...</p>;

  const isAdmin = user.role === "admin";
  const displayRole = isAdmin ? "Admin" : "Student";

  return (
    <DashboardLayout>
      <h1 className="welcome">Welcome, {user.name} 👋</h1>
      <p className="muted">
        {isAdmin ? "Manage students, courses and system activities." : "View your courses, assignments and attendance."}
      </p>

      {/* Sprint 3 requirement: name, role, created date and time */}
      <div className="stats">
        <div className="stat"><span className="stat-icon blue">👤</span><div><small>Name</small><strong>{user.name}</strong></div></div>
        <div className="stat"><span className="stat-icon green">🛡️</span><div><small>Role</small><strong>{displayRole}</strong></div></div>
        <div className="stat wide"><span className="stat-icon orange">🕒</span><div><small>Account created</small><strong>{formatDateTime(getCreated(user))}</strong></div></div>
      </div>

      {isAdmin ? (
        <>
          <div className="stats">
            <div className="stat"><span className="stat-icon blue">👥</span><div><small>Total Students</small><strong>240</strong></div></div>
            <div className="stat"><span className="stat-icon green">📘</span><div><small>Active Courses</small><strong>12</strong></div></div>
            <div className="stat"><span className="stat-icon orange">➕</span><div><small>New Students</small><strong>38</strong></div></div>
            <div className="stat"><span className="stat-icon purple">📊</span><div><small>Reports</small><strong>13</strong></div></div>
          </div>

          <div className="panel">
            <h3>Recent Students</h3>
            <table>
              <thead><tr><th>Student ID</th><th>Name</th><th>Course</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                <tr><td>ST001</td><td>John Smith</td><td>BSc IT</td><td className="active-text">Active</td><td>Edit</td></tr>
                <tr><td>ST002</td><td>Sarah Kim</td><td>BCA</td><td className="inactive-text">Inactive</td><td>Edit</td></tr>
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="stats">
            <div className="stat"><span className="stat-icon blue">📘</span><div><small>My Courses</small><strong>6</strong></div></div>
            <div className="stat"><span className="stat-icon green">📝</span><div><small>Assignments</small><strong>30</strong></div></div>
            <div className="stat"><span className="stat-icon purple">✅</span><div><small>Completed</small><strong>15</strong></div></div>
            <div className="stat"><span className="stat-icon orange">📊</span><div><small>Attendance</small><strong>99%</strong></div></div>
          </div>

          <div className="panel">
            <div className="panel-head"><h3>Recent announcements</h3><a href="#all" onClick={(e) => e.preventDefault()}>view all</a></div>
            <div className="announce"><span>📢</span><div><b>Semester Exam Schedule</b><p>The semester exam schedule has been released. Please check your email.</p></div><time>08 May 2026</time></div>
            <div className="announce"><span>📢</span><div><b>New Course Materials</b><p>Study materials for Database Systems have been uploaded.</p></div><time>05 May 2026</time></div>
          </div>
        </>
      )}
      <p className="note">Numbers and tables below your account details are sample data until the Students, Courses and Reports modules are connected.</p>
    </DashboardLayout>
  );
}
