import express from "express";
import {
    getCourses,
    getCourse,
    addCourse,
    editCourse,
    removeCourse
} from "../controllers/courseController.js";
import { verifyToken, authorizeRoles } from "../middleware/authMiddleware.js";
import { validateCourse } from "../middleware/validationMiddleware.js";

const router = express.Router();

// RBAC: admin and student can read, only admin can create, update or delete
router.get("/courses", verifyToken, getCourses);
router.get("/courses/:id", verifyToken, getCourse);
router.post("/courses", verifyToken, authorizeRoles("admin"), validateCourse, addCourse);
router.put("/courses/:id", verifyToken, authorizeRoles("admin"), validateCourse, editCourse);
router.delete("/courses/:id", verifyToken, authorizeRoles("admin"), removeCourse);

export default router;
