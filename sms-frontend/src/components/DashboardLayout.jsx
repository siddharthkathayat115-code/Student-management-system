import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const adminMenu = ["Dashboard", "Students", "Courses", "Reports", "Settings"];
const studentMenu = ["Dashboard", "My Courses", "My Reports", "Assignments", "Settings"];
const icons = { Dashboard: "▦", Students: "👤", Courses: "📘", Reports: "📊", Settings: "⚙️", "My Courses": "📘", "My Reports": "📊", Assignments: "📝" };

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";
  const menu = isAdmin ? adminMenu : studentMenu;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo light />
        <ul>
          {menu.map((item, i) => (
            <li key={item} className={i === 0 ? "active" : ""}>
              <span>{icons[item]}</span> {item}
            </li>
          ))}
        </ul>
        <button className="logout" onClick={handleLogout}>⎋ Logout</button>
      </aside>

      <div className="main">
        <div className="topbar">
          <input placeholder={isAdmin ? "Search students, courses..." : "Search assignments, courses..."} />
          <div className="topbar-right">
            <span className="bell">🔔<b>3</b></span>
            <span className="user-chip">🧑‍💼 {isAdmin ? "Admin" : "Student"}</span>
          </div>
        </div>
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
