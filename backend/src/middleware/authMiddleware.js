import jwt from "jsonwebtoken";

// 1. Authentication: is the user logged in? (valid JWT in the Authorization header)
export const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Access denied. No token provided." });
        }

        const token = authHeader.split(" ")[1];
        req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, email, role }
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token." });
    }
};

// 2. Authorization (RBAC): is the user's role allowed on this route?
// Example: authorizeRoles("admin")  or  authorizeRoles("admin", "student")
export const authorizeRoles = (...allowedRoles) => (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
            message: `Access denied. Allowed role: ${allowedRoles.join(" or ")}.`
        });
    }
    next();
};

// Shortcut used by the admin-only routes
export const verifyAdmin = authorizeRoles("admin");
