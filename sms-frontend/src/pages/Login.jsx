
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
        role: "student"
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(form.email.trim())) {
            return setError("Please enter a valid email address.");
        }

        if (!form.password) {
            return setError("Please enter your password.");
        }

        if (form.password.length < 8) {
            return setError("Password must be at least 8 characters.");
        }

        if (!["admin", "student"].includes(form.role)) {
            return setError("Please select a valid role.");
        }

        setLoading(true);

        try {
            await login(
                form.email,
                form.password,
                form.role
            );

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed. Check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-side">
                <h1>
                    Student<br />
                    Management<br />
                    <span>System</span>
                </h1>

                <p>
                    Manage students. Track progress.
                    Build a better learning environment.
                </p>

                <div className="auth-art">🎓📚</div>
            </div>

            <div className="auth-panel">
                <form className="auth-card" onSubmit={handleSubmit}>
                    <div className="auth-head">
                        <span className="auth-cap">🎓</span>
                        <h2>Student Management System</h2>
                        <p>Login to your account</p>
                    </div>

                    {error && (
                        <div className="alert" role="alert">
                            {error}
                        </div>
                    )}

                    <label htmlFor="role">Login as</label>
                    <select
                        id="role"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                    >
                        <option value="student">Student</option>
                        <option value="admin">Admin</option>
                    </select>

                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <div className="auth-row">
                        <label className="check">
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <span>Forgot Password?</span>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                    <p className="auth-foot">
                        Don’t have an account?{" "}
                        <Link to="/register">Register</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
