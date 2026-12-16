import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Any logged-in user can enter
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="loading">Loading...</p>;
  if (!localStorage.getItem("token") || !user) return <Navigate to="/login" replace />;
  return children;
}
