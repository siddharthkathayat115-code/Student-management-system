import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { fileUrl } from "../utils/files";
import { formatDateTime, getErrorMessage } from "../utils/format";

export default function Settings() {
  const { user, saveUser } = useAuth();
  const [message, setMessage] = useState("");

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const data = new FormData();
    data.append("profilePicture", file);
    try {
      const res = await api.patch("/auth/me/profile-picture", data);
      saveUser(res.data.user);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(getErrorMessage(err, "Could not upload the picture"));
    }
  };

  return (
    <>
      <h1 className="welcome">Settings</h1>
      <div className="panel profile-block">
        {user.profile_picture && <img className="profile-photo" src={fileUrl(user.profile_picture)} alt={user.name} />}
        <div>
          <label htmlFor="photo">{user.role === "admin" ? "Profile picture (optional)" : "Profile picture"}</label>
          <input id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />
          <p role="status">{message}</p>
        </div>
      </div>
      <div className="panel settings-grid">
        <div><small>Full name</small><strong>{user.name}</strong></div>
        <div><small>Email</small><strong>{user.email}</strong></div>
        <div><small>Account created</small><strong>{formatDateTime(user.created_at)}</strong></div>
      </div>
    </>
  );
}
