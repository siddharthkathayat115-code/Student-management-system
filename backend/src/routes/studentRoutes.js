
import express from "express";

import {
    getStudents,
    getStudent,
    editStudent,
    removeStudent
} from "../controllers/studentController.js";

import {
    verifyToken,
    verifyAdmin
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin: View all students
router.get(
    "/students",
    verifyToken,
    verifyAdmin,
    getStudents
);

// Admin: View one student
router.get(
    "/students/:id",
    verifyToken,
    verifyAdmin,
    getStudent
);

// Admin: Update student
router.put(
    "/students/:id",
    verifyToken,
    verifyAdmin,
    editStudent
);

// Admin: Delete student
router.delete(
    "/students/:id",
    verifyToken,
    verifyAdmin,
    removeStudent
);

export default router;
