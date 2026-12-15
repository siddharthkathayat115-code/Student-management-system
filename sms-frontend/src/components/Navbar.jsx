
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="navbar">
            <Link to="/" className="nav-brand">
                🎓 <span>Student Management System</span>
            </Link>

            <nav>
                {!user ? (
                    <>
                        <a href="/#features">Features</a>
                        <a href="/#roles">Roles</a>
                        <Link to="/terms">Terms</Link>
                        <Link to="/login" className="btn btn-outline">
                            Login
                        </Link>
                        <Link to="/register" className="btn btn-primary">
                            Register
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/dashboard">Dashboard</Link>

                        {user.role === "admin" && (
                            <Link to="/students">Manage Students</Link>
                        )}

                        <span>Welcome, {user.name}</span>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}
            </nav>
        </header>
    );
}
