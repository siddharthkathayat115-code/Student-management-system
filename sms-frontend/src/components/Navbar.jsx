import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="nav-brand">🎓 <span>Student Management System</span></Link>
      <nav>
        <a href="/#features">Features</a>
        <a href="/#roles">Roles</a>
        <Link to="/terms">Terms</Link>
        <Link to="/login" className="btn btn-outline">Login</Link>
        <Link to="/register" className="btn btn-primary">Register</Link>
      </nav>
    </header>
  );
}
