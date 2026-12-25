import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { validateName, validateEmail, validatePassword, onlyErrors } from "../utils/validators";
import { getErrorMessage } from "../utils/format";
import Logo from "../components/Logo";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const found = onlyErrors({
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: form.password !== form.confirm ? "Passwords do not match" : "",
      photo: !photo ? "A profile picture is required" : photo.size > 2 * 1024 * 1024 ? "Picture must be under 2 MB" : "",
      agree: agree ? "" : "Please accept the Terms and Conditions",
    });
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", form.name.trim());
      data.append("email", form.email.trim());
      data.append("password", form.password);
      data.append("profilePicture", photo);
      await api.post("/auth/register", data);
      navigate("/login");
    } catch (err) {
      // The backend can also send errors for each field
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      setError(getErrorMessage(err, "Registration failed. Please check that the backend is running."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <Link to="/" className="auth-brand"><Logo light /></Link>
        <div className="auth-side-content"><span className="eyebrow eyebrow-light">JOIN EDUTRACK</span><h1>Start your<br /><span>learning</span><br />journey here.</h1><p>Create your account to access your personal academic workspace and stay connected.</p><div className="auth-points"><span>Secure account access</span><span>One organised platform</span></div></div>
        <div className="auth-side-footer">STUDENT MANAGEMENT SYSTEM <span>•</span> EDUTRACK</div>
      </div>

      <div className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit} noValidate>
          <div className="auth-head">
            <span className="auth-form-label">EDUTRACK ACCOUNT</span>
            <h2>Create your account</h2>
            <p>Register to get started</p>
          </div>

          {error && <div className="alert" role="alert">{error}</div>}

          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" placeholder="Enter your full name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="field-error">{errors.name}</span>}

          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" placeholder="Enter your email address" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
          <label htmlFor="photo">Profile picture</label>
          <input id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhoto(e.target.files[0] || null)} />
          {errors.photo && <span className="field-error">{errors.photo}</span>}

          <div className="two-col">
            <div>
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} />
            </div>
            <div>
              <label htmlFor="confirm">Confirm Password</label>
              <input id="confirm" name="confirm" type="password" placeholder="Confirm" value={form.confirm} onChange={handleChange} aria-invalid={Boolean(errors.confirm)} />
            </div>
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
          {errors.confirm && <span className="field-error">{errors.confirm}</span>}
          <span className="hint">At least 6 characters, with a letter and a number.</span>

          <label className="check">
            <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setErrors({ ...errors, agree: "" }); }} />
            I agree to the <Link to="/terms" target="_blank">Terms and Conditions</Link>
          </label>
          {errors.agree && <span className="field-error">{errors.agree}</span>}

          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="auth-foot">Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
}
