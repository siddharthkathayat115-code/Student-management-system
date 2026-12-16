import express from "express";
import {
    getStudents,
    getStudent,
    addStudent,
    editStudent,
    removeStudent
} from "../controllers/studentController.js";
import { verifyToken, authorizeRoles } from "../middleware/authMiddleware.js";
import { validateCreateStudent, validateUpdateStudent } from "../middleware/validationMiddleware.js";

const router = express.Router();

// RBAC: every student route is admin only
router.use("/students", verifyToken, authorizeRoles("admin"));

router.get("/students", getStudents);
router.get("/students/:id", getStudent);
router.post("/students", validateCreateStudent, addStudent);
router.put("/students/:id", validateUpdateStudent, editStudent);
router.delete("/students/:id", removeStudent);

export default router;
