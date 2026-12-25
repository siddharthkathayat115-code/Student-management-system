import { removeFile } from "../utils/removeFile.js";
import { updateUserProfilePicture } from "../models/userModel.js";

import bcrypt from "bcryptjs";

import {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} from "../models/studentModel.js";

import { isValidId } from "../utils/isValidId.js";

// Get all students
export const getStudents = async (req, res) => {
    try {
        const students = await getAllStudents();

        return res.status(200).json({
            success: true,
            message: "Students retrieved successfully",
            total: students.length,
            students
        });
    } catch (error) {
        console.error("Get students error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while retrieving students"
        });
    }
};

// Get one student
export const getStudent = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const student = await getStudentById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student retrieved successfully",
            student
        });
    } catch (error) {
        console.error("Get student error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while retrieving student"
        });
    }
};

// Create student
export const addStudent = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        if (!req.file) {
            return res.status(400).json({ success: false, message: "A profile picture is required" });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const student = await createStudent(
            name,
            email,
            hashedPassword,
            phone
        );
        await updateUserProfilePicture(student.id, "student", `/uploads/${req.file.filename}`);

        return res.status(201).json({
            success: true,
            message: "Student created successfully",
            student
        });
    } catch (error) {
        console.error("Create student error:", error.message);
        await removeFile(req.file?.filename);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "This email is already registered"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error while creating student"
        });
    }
};

// Update student
export const editStudent = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const { name, email, phone } = req.body;

        const student = await updateStudent(
            req.params.id,
            name,
            email,
            phone
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });
    } catch (error) {
        console.error("Update student error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "This email is already registered"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error while updating student"
        });
    }
};

// Delete student
export const removeStudent = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const student = await deleteStudent(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        await removeFile(student.profile_picture);

        return res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            student
        });
    } catch (error) {
        console.error("Delete student error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while deleting student"
        });
    }
};
