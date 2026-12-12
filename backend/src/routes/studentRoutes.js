import express from "express";
import { getStudents, getStudent, editStudent, removeStudent } from "../controllers/studentController.js";
import { verifyToken, verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/students", verifyToken, verifyAdmin, getStudents);
router.get("/students/:id", verifyToken, verifyAdmin, getStudent);
router.put("/students/:id", verifyToken, verifyAdmin, editStudent);
router.delete("/students/:id", verifyToken, verifyAdmin, removeStudent);

export default router;
