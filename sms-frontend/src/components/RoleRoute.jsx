import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// RBAC on the frontend: only the listed roles can open the page.
// Example: <RoleRoute roles={["admin"]}> ... </RoleRoute>
// The backend also checks the role, so this is for a good user experience only.
export default function RoleRoute({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to="/unauthorized" replace />;
  return children;
}
