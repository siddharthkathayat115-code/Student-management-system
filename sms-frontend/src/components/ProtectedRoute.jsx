
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user } = useAuth();
    const token = localStorage.getItem("token");

    // Redirect users who are not logged in
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    // Restrict access based on user role
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
