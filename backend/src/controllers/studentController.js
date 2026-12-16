import bcrypt from "bcryptjs";
import {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} from "../models/studentModel.js";
import { isValidId } from "../utils/isValidId.js";

// READ all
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
        return res.status(500).json({ message: "Server error while retrieving students" });
    }
};

// READ one
export const getStudent = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const student = await getStudentById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json({ message: "Student retrieved successfully", student });
    } catch (error) {
        console.error("Get student error:", error);
        return res.status(500).json({ message: "Server error while retrieving student" });
    }
};

// CREATE
export const addStudent = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const student = await createStudent(name, email, hashedPassword, phone);

        return res.status(201).json({ message: "Student created successfully", student });
    } catch (error) {
        console.error("Create student error:", error);
        if (error.code === "23505") {
            return res.status(409).json({ message: "This email is already registered" });
        }
        return res.status(500).json({ message: "Server error while creating student" });
    }
};

// UPDATE
export const editStudent = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const { name, email, phone } = req.body;
        const student = await updateStudent(req.params.id, name, email, phone);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json({ message: "Student updated successfully", student });
    } catch (error) {
        console.error("Update student error:", error);
        if (error.code === "23505") {
            return res.status(409).json({ message: "This email is already registered" });
        }
        return res.status(500).json({ message: "Server error while updating student" });
    }
};

// DELETE
export const removeStudent = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const student = await deleteStudent(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json({ message: "Student deleted successfully", student });
    } catch (error) {
        console.error("Delete student error:", error);
        return res.status(500).json({ message: "Server error while deleting student" });
    }
};
