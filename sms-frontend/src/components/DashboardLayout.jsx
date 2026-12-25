import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import Icon from "./Icon";
import { fileUrl } from "../utils/files";

const adminMenu = [
  { to: "/dashboard", label: "Dashboard", icon: "grid" },
  { to: "/students", label: "Students", icon: "users" },
  { to: "/courses", label: "Courses", icon: "book" },
  { to: "/assignments", label: "Assignments", icon: "clipboard" },
  { to: "/reports", label: "Reports", icon: "chart" },
  { to: "/settings", label: "Settings", icon: "settings" },
];
const studentMenu = [
  { to: "/dashboard", label: "Dashboard", icon: "grid" },
  { to: "/courses", label: "My Courses", icon: "book" },
  { to: "/reports", label: "My Reports", icon: "chart" },
  { to: "/assignments", label: "Assignments", icon: "clipboard" },
  { to: "/settings", label: "Settings", icon: "settings" },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user.role === "admin";
  const menu = isAdmin ? adminMenu : studentMenu;
  const initials = (user.name || "U").split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo light />
        <nav aria-label="Main menu">{menu.map((item) => <NavLink key={item.to} to={item.to}><Icon name={item.icon} size={19} /><span>{item.label}</span></NavLink>)}</nav>
        <button className="logout" onClick={handleLogout}><Icon name="logout" size={18} /> Logout</button>
      </aside>
      <div className="main">
        <header className="topbar">
          <span />
          <div className="topbar-right">
            <div className="user-chip">{user.profile_picture ? <img className="user-avatar" src={fileUrl(user.profile_picture)} alt="" /> : <span className="user-avatar">{initials}</span>}<b>{user.name}</b></div>
          </div>
        </header>
        <div className="content"><Outlet /></div>
      </div>
    </div>
  );
}
