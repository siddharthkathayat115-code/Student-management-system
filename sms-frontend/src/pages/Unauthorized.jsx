import { Link } from "react-router-dom";

// Shown when a user opens a page their role is not allowed to see (403)
export default function Unauthorized() {
  return (
    <div className="panel center">
      <h1>403</h1>
      <h3>Access denied</h3>
      <p className="muted">Your role does not have permission to open this page.</p>
      <Link to="/dashboard" className="btn btn-primary">Back to dashboard</Link>
    </div>
  );
}
