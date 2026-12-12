import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", role: "student" });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (!agree) return setError("Please accept the Terms and Conditions to continue.");

    setLoading(true);
    try {
      const { confirm, ...payload } = form;
      await api.post("/auth/register", payload);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <h1>Student<br />Management<br /><span>System</span></h1>
        <p>Create your account to access your dashboard.</p>
        <div className="auth-art">🎓📚</div>
      </div>

      <div className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="auth-head">
            <span className="auth-cap">🎓</span>
            <h2>Create your account</h2>
            <p>Register to get started</p>
          </div>

          {error && <div className="alert" role="alert">{error}</div>}

          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" placeholder="Enter your full name" value={form.name} onChange={handleChange} required />

          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="Enter your email address" value={form.email} onChange={handleChange} required />

          <label htmlFor="role">Role</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <div className="two-col">
            <div>
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="confirm">Confirm Password</label>
              <input id="confirm" name="confirm" type="password" placeholder="Confirm" value={form.confirm} onChange={handleChange} required />
            </div>
          </div>

          <label className="check">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            I agree to the <Link to="/terms" target="_blank">Terms and Conditions</Link>
          </label>

          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="auth-foot">Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
}
