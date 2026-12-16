import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail, findUserById } from "../models/userModel.js";

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: "Please provide name, email, password and role" });
        }
        if (!["admin", "student"].includes(role)) {
            return res.status(400).json({ message: "Role must be admin or student" });
        }

        const existingUser = await findUserByEmail(email, role);
        if (existingUser) {
            return res.status(409).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await createUser(name, email, hashedPassword, role);

        return res.status(201).json({
            message: "Registration successful",
            user: { id: user.id, name: user.name, email: user.email, role, createdAt: user.created_at }
        });
    } catch (error) {
        console.error("Registration error:", error);
        return res.status(500).json({ message: "Server error during registration" });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({ message: "Please provide email, password and role" });
        }
        if (!["admin", "student"].includes(role)) {
            return res.status(400).json({ message: "Role must be admin or student" });
        }

        const user = await findUserByEmail(email, role);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: { id: user.id, name: user.name, email: user.email, role, createdAt: user.created_at }
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Server error during login" });
    }
};

// GET /api/auth/me  (needs verifyToken first, which sets req.user)
export const me = async (req, res) => {
    try {
        const user = await findUserById(req.user.id, req.user.role);
        if (!user) {
            return res.status(401).json({ message: "User no longer exists" });
        }

        return res.status(200).json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: req.user.role,
                createdAt: user.created_at
            }
        });
    } catch (error) {
        console.error("Me error:", error);
        return res.status(500).json({ message: "Server error while loading user" });
    }
};

// JWT is stateless: the frontend just deletes the token
export const logout = (req, res) => {
    return res.status(200).json({ message: "Logged out successfully" });
};
