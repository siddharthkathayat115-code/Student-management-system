
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import fs from "fs/promises";
import path from "path";

import {
    createUser,
    findUserByEmail,
    findUserById,
    updateUserProfilePicture
} from "../models/userModel.js";

const deleteUploadedFile = async (filename) => {
    if (!filename) return;

    const filePath = path.resolve(
        process.cwd(),
        "uploads",
        filename
    );

    try {
        await fs.unlink(filePath);
    } catch (error) {
        if (error.code !== "ENOENT") {
            console.error("File cleanup error:", error.message);
        }
    }
};

// Register a student with a mandatory profile picture
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            await deleteUploadedFile(req.file?.filename);

            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "A profile picture is required"
            });
        }

        const existingUser = await findUserByEmail(email, "student");

        if (existingUser) {
            await deleteUploadedFile(req.file.filename);

            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const profilePicture = `/uploads/${req.file.filename}`;

        const user = await createUser(
            name,
            email,
            hashedPassword,
            "student",
            profilePicture
        );

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user
        });
    } catch (error) {
        await deleteUploadedFile(req.file?.filename);

        console.error("Registration error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};

// Login as admin or student
export const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password and role are required"
            });
        }

        if (!["admin", "student"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            });
        }

        const user = await findUserByEmail(email, role);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                profile_picture: user.profile_picture
            }
        });
    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

// Get currently authenticated user
export const me = async (req, res) => {
    try {
        const user = await findUserById(
            req.user.id,
            req.user.role
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.error("Get user error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve user information"
        });
    }
};

// Update authenticated user's profile picture
export const updateProfilePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a profile picture"
            });
        }

        const currentUser = await findUserById(
            req.user.id,
            req.user.role
        );

        if (!currentUser) {
            await deleteUploadedFile(req.file.filename);

            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const profilePicture = `/uploads/${req.file.filename}`;

        const user = await updateUserProfilePicture(
            req.user.id,
            req.user.role,
            profilePicture
        );

        if (!user) {
            await deleteUploadedFile(req.file.filename);

            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (currentUser.profile_picture) {
            const oldFilename = path.basename(
                currentUser.profile_picture
            );

            if (oldFilename !== req.file.filename) {
                await deleteUploadedFile(oldFilename);
            }
        }

        return res.status(200).json({
            success: true,
            message: "Profile picture updated successfully",
            user
        });
    } catch (error) {
        await deleteUploadedFile(req.file?.filename);

        console.error("Profile picture update error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to update profile picture"
        });
    }
};

// Logout
export const logout = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
};
