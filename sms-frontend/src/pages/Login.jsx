import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateEmail, onlyErrors } from "../utils/validators";
import { getErrorMessage } from "../utils/format";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const found = onlyErrors({
      email: validateEmail(form.email),
      password: form.password ? "" : "Password is required",
    });
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      await login(form.email.trim(), form.password, form.role);
      navigate("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err, "Login failed. Please check that the backend is running."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <h1>Student<br />Management<br /><span>System</span></h1>
        <p>Manage students. Track progress. Build a better learning environment.</p>
        <div className="auth-art">🎓📚</div>
      </div>

      <div className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit} noValidate>
          <div className="auth-head">
            <span className="auth-cap">🎓</span>
            <h2>Student Management System</h2>
            <p>Login to your account</p>
          </div>

          {error && <div className="alert" role="alert">{error}</div>}

          <label htmlFor="role">Login as</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="Enter your email address" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
          {errors.email && <span className="field-error">{errors.email}</span>}

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} />
          {errors.password && <span className="field-error">{errors.password}</span>}

          <div className="auth-row">
            <label className="check"><input type="checkbox" /> Remember me</label>
            <a href="#forgot" onClick={(e) => e.preventDefault()}>Forget Password?</a>
          </div>

          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="auth-foot">Don’t have an account? <Link to="/register">Register</Link></p>
        </form>
      </div>
    </div>
  );
}
