import { useAuth } from "../context/AuthContext";
import { formatDateTime } from "../utils/format";

// Shows the logged-in user's profile (read only for now)
export default function Settings() {
  const { user } = useAuth();

  return (
    <>
      <h1 className="welcome">Settings</h1>
      <p className="muted">Your account information.</p>

      <div className="panel settings-grid">
        <div><small>Full name</small><strong>{user.name}</strong></div>
        <div><small>Email</small><strong>{user.email}</strong></div>
        <div><small>Role</small><strong>{user.role === "admin" ? "Admin" : "Student"}</strong></div>
        <div><small>Account created</small><strong>{formatDateTime(user.createdAt || user.created_at)}</strong></div>
      </div>
      <p className="note">Editing the profile and changing the password will be added in a later sprint.</p>
    </>
  );
}
