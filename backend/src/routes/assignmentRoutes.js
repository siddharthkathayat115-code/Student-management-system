import express from "express";
import { verifyToken, authorizeRoles } from "../middleware/authMiddleware.js";
import { uploadDocument } from "../middleware/uploadMiddleware.js";
import * as c from "../controllers/assignmentController.js";

const router = express.Router();
const admin = [verifyToken, authorizeRoles("admin")];
const student = [verifyToken, authorizeRoles("student")];

router.get("/assignments", verifyToken, c.listAssignments);
router.post("/assignments", admin, uploadDocument, c.saveAssignment);
router.put("/assignments/:id", admin, uploadDocument, c.saveAssignment);
router.delete("/assignments/:id", admin, c.deleteAssignment);

router.get("/submissions", verifyToken, c.listSubmissions);
router.post("/assignments/:id/submission", student, uploadDocument, c.createSubmission);
router.put("/submissions/:id", student, uploadDocument, c.updateSubmission);
router.delete("/submissions/:id", verifyToken, c.deleteSubmission);

export default router;
