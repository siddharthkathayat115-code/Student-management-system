import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="nav-brand"><Logo /></Link>
      <nav aria-label="Main navigation">
        <a href="/#features">Features</a>
        <a href="/#roles">For users</a>
        <Link to="/terms">Terms</Link>
        <Link to="/login" className="btn btn-outline">Login</Link>
        <Link to="/register" className="btn btn-primary">Get started</Link>
      </nav>
    </header>
  );
}
