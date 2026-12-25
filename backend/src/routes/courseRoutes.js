
import express from "express";

import {
    getCourses,
    getCourse,
    addCourse,
    editCourse,
    removeCourse
} from "../controllers/courseController.js";

import {
    verifyToken,
    authorizeRoles
} from "../middleware/authMiddleware.js";

import {
    validateCourse
} from "../middleware/validationMiddleware.js";

const router = express.Router();

// Admin and students can view courses
router.get("/courses", verifyToken, getCourses);
router.get("/courses/:id", verifyToken, getCourse);

// Only admins can manage courses
router.post(
    "/courses",
    verifyToken,
    authorizeRoles("admin"),
    validateCourse,
    addCourse
);

router.put(
    "/courses/:id",
    verifyToken,
    authorizeRoles("admin"),
    validateCourse,
    editCourse
);

router.delete(
    "/courses/:id",
    verifyToken,
    authorizeRoles("admin"),
    removeCourse
);

export default router;
