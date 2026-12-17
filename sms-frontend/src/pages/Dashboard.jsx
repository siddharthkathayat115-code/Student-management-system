import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { formatDateTime, formatStudentId } from "../utils/format";
import Icon from "../components/Icon";

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/courses").then((res) => setCourses(res.data.courses || [])).catch(() => {});
    if (isAdmin) api.get("/students").then((res) => setStudents(res.data.students || [])).catch(() => {});
  }, [isAdmin]);

  const created = user.createdAt || user.created_at;
  const profileCards = [
    { label: "Name", value: user.name, icon: "user", tone: "blue" },
    { label: "Role", value: isAdmin ? "Administrator" : "Student", icon: "shield", tone: "green" },
    { label: "Account created", value: formatDateTime(created), icon: "clock", tone: "orange", wide: true },
  ];
  const metricCards = isAdmin ? [
    { label: "Total Students", value: students.length, icon: "users", tone: "blue" },
    { label: "Total Courses", value: courses.length, icon: "book", tone: "green" },
    { label: "New Students", value: Math.min(students.length, 5), icon: "user", tone: "purple" },
    { label: "Reports", value: "13", icon: "chart", tone: "orange" },
  ] : [
    { label: "Available Courses", value: courses.length, icon: "book", tone: "blue" },
    { label: "Assignments", value: "30", icon: "clipboard", tone: "green" },
    { label: "Completed", value: "15", icon: "check", tone: "purple" },
    { label: "Attendance", value: "99%", icon: "chart", tone: "orange" },
  ];

  return (
    <>
      <div className="dashboard-intro">
        <h1 className="welcome">Welcome, {user.name}</h1>
        <p className="muted">{isAdmin ? "Manage students, courses and system activities." : "View your courses, assignments and attendance."}</p>
      </div>

      <div className="profile-cards">
        {profileCards.map((card) => <div className={`profile-card ${card.wide ? "profile-card-wide" : ""}`} key={card.label}><span className={`stat-icon ${card.tone}`}><Icon name={card.icon} size={21} /></span><div><small>{card.label}</small><strong>{card.value || "Not available"}</strong></div></div>)}
      </div>

      <div className="stats dashboard-metrics">
        {metricCards.map((card) => <div className="stat" key={card.label}><span className={`stat-icon ${card.tone}`}><Icon name={card.icon} size={21} /></span><div><small>{card.label}</small><strong>{card.value}</strong></div></div>)}
      </div>

      {isAdmin ? (
        <div className="panel dashboard-panel"><div className="panel-head"><h3>Recent Students</h3><span className="table-count">{students.length} students</span></div><table><thead><tr><th>Student ID</th><th>Name</th><th>Email</th><th>Registered</th></tr></thead><tbody>{students.length === 0 && <tr><td colSpan="4" className="empty-state">No students registered yet.</td></tr>}{[...students].reverse().slice(0, 5).map((s) => <tr key={s.id}><td>{formatStudentId(s.id)}</td><td className="table-person">{s.name}</td><td>{s.email}</td><td>{formatDateTime(s.created_at)}</td></tr>)}</tbody></table></div>
      ) : (
        <div className="panel dashboard-panel announcements-panel"><div className="panel-head"><h3>Recent announcements</h3></div><div className="announcement-item"><span className="announcement-mark"><Icon name="megaphone" /></span><div><b>Semester Exam Schedule</b><p>The semester exam schedule has been released. Please check your email.</p></div><time>08 May 2026</time></div><div className="announcement-item"><span className="announcement-mark"><Icon name="megaphone" /></span><div><b>New Course Materials</b><p>Study materials for Database Systems have been uploaded.</p></div><time>05 May 2026</time></div></div>
      )}
      <p className="note">Students, courses and account details are live. Reports, assignments, attendance and announcements are sample data until those modules are built.</p>
    </>
  );
}
