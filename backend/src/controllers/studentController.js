
import bcrypt from "bcryptjs";

import {
    createUser,
    findUserByEmail,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../models/userModel.js";

// Create a new student
export const createStudent = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        const existingStudent = await findUserByEmail(
            normalizedEmail,
            "student"
        );

        if (existingStudent) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await createUser(
            name.trim(),
            normalizedEmail,
            hashedPassword,
            "student"
        );

        return res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {
        console.error("Create student error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        return res.status(500).json({
            message: "Server error while creating student"
        });
    }
};

// Get all students
export const getStudents = async (req, res) => {
    try {
        const students = await getAllStudents();

        return res.status(200).json({
            message: "Students retrieved successfully",
            total: students.length,
            students
        });
    } catch (error) {
        console.error("Get students error:", error);

        return res.status(500).json({
            message: "Server error while retrieving students"
        });
    }
};

// Get student by ID
export const getStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await getStudentById(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student retrieved successfully",
            student
        });
    } catch (error) {
        console.error("Get student error:", error);

        return res.status(500).json({
            message: "Server error while retrieving student"
        });
    }
};

// Update student
export const editStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        if (!name?.trim() || !email?.trim()) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        const student = await updateStudent(
            id,
            name.trim(),
            normalizedEmail
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });
    } catch (error) {
        console.error("Update student error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "This email is already registered"
            });
        }

        return res.status(500).json({
            message: "Server error while updating student"
        });
    }
};

// Delete student
export const removeStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await deleteStudent(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student deleted successfully",
            student
        });
    } catch (error) {
        console.error("Delete student error:", error);

        return res.status(500).json({
            message: "Server error while deleting student"
        });
    }
};
