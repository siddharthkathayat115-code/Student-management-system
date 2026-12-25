
import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected dashboard route
router.get("/dashboard", verifyToken, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Dashboard data retrieved successfully",
        user: req.user
    });
});

export default router;
