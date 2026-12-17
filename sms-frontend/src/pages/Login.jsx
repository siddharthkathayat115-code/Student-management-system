import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
import Icon from "../components/Icon";
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) return setError("Please enter a valid email address.");
    if (!form.password) return setError("Please enter your password.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (!["admin", "student"].includes(form.role)) return setError("Please select a valid role.");
    setLoading(true);
    try {
      await login(form.email.trim(), form.password, form.role);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed. Check your email and password.");
    } finally { setLoading(false); }
  };

  return (
    <main className="auth-page auth-login">
      <section className="auth-side">
        <Link to="/" className="auth-brand"><Logo light /></Link>
        <div className="auth-side-content"><span className="eyebrow eyebrow-light">WELCOME TO EDUTRACK</span><h1>Your academic<br /><span>workspace</span><br />starts here.</h1><p>A simple and secure way to stay connected with student information and academic progress.</p><div className="auth-points"><span><Icon name="shield" size={18} /> Secure role-based access</span><span><Icon name="users" size={18} /> One organised platform</span></div></div>
        <div className="auth-side-footer">STUDENT MANAGEMENT SYSTEM <span>•</span> EDUTRACK</div>
      </section>
      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="auth-head"><span className="auth-form-label">ACCOUNT ACCESS</span><h2>Welcome back</h2><p>Enter your details to sign in to EduTrack.</p></div>
          {error && <div className="alert" role="alert">{error}</div>}
          <label htmlFor="role">Sign in as</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}><option value="student">Student</option><option value="admin">Administrator</option></select>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="name@example.com" value={form.email} onChange={handleChange} autoComplete="username" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handleChange} autoComplete="current-password" required />
          <div className="auth-row"><label className="check"><input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember me</label><Link to="/terms">Terms and Conditions</Link></div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
          <p className="auth-foot">Don't have an account? <Link to="/register">Create an account</Link></p>
          <Link to="/" className="back-home">Back to homepage</Link>
        </form>
      </section>
    </main>
  );
}
