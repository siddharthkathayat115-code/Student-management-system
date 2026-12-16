import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

// Each role sees its own menu
const adminMenu = [
  { to: "/dashboard", label: "Dashboard", icon: "▦" },
  { to: "/students", label: "Students", icon: "👤" },
  { to: "/courses", label: "Courses", icon: "📘" },
  { to: "/reports", label: "Reports", icon: "📊" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

const studentMenu = [
  { to: "/dashboard", label: "Dashboard", icon: "▦" },
  { to: "/courses", label: "My Courses", icon: "📘" },
  { to: "/reports", label: "My Reports", icon: "📊" },
  { to: "/assignments", label: "Assignments", icon: "📝" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user.role === "admin";
  const menu = isAdmin ? adminMenu : studentMenu;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo light />
        <nav aria-label="Main menu">
          {menu.map((item) => (
            <NavLink key={item.to} to={item.to}>
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="logout" onClick={handleLogout}>⎋ Logout</button>
      </aside>

      <div className="main">
        <div className="topbar">
          <input placeholder={isAdmin ? "Search students, courses..." : "Search assignments, courses..."} aria-label="Search" />
          <div className="topbar-right">
            <span className="bell">🔔<b>3</b></span>
            <span className="user-chip">🧑‍💼 {user.name} · {isAdmin ? "Admin" : "Student"}</span>
          </div>
        </div>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
