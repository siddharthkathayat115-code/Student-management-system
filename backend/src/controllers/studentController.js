
import {
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../models/userModel.js";

// Get all registered students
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

// Get a single student by ID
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

// Update student details
export const editStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        if (!name || !email || !name.trim() || !email.trim()) {
            return res.status(400).json({
                message: "Please provide name and email"
            });
        }

        const student = await updateStudent(
            id,
            name.trim(),
            email.trim()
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
