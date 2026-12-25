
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
    authorizeRoles
} from "../middleware/authMiddleware.js";

import {
    validateCreateStudent,
    validateUpdateStudent
} from "../middleware/validationMiddleware.js";

const router = express.Router();

// All student management routes require admin access
router.use(verifyToken, authorizeRoles("admin"));

// Get all students
router.get("/students", getStudents);

// Get one student
router.get("/students/:id", getStudent);

// Create a student
router.post("/students", validateCreateStudent, addStudent);

// Update a student
router.put("/students/:id", validateUpdateStudent, editStudent);

// Delete a student
router.delete("/students/:id", removeStudent);

export default router;
