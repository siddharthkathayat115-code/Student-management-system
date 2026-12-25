
import express from "express";

import {
    getStudents,
    getStudent,
    addStudent,
    editStudent,
    removeStudent
} from "../controllers/studentController.js";

import {
    verifyToken,
    verifyAdmin
} from "../middleware/authMiddleware.js";

import {
    validateCreateStudent,
    validateUpdateStudent
} from "../middleware/validationMiddleware.js";

import { uploadProfilePicture } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// All student management routes require administrator access
router.use("/students", verifyToken, verifyAdmin);

// Get all students
router.get("/students", getStudents);

// Get student by ID
router.get("/students/:id", getStudent);

// Create student
router.post(
    "/students",
    uploadProfilePicture,
    validateCreateStudent,
    addStudent
);

// Update student
router.put(
    "/students/:id",
    validateUpdateStudent,
    editStudent
);

// Delete student
router.delete("/students/:id", removeStudent);

export default router;
