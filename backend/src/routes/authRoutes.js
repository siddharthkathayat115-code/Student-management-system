import express from "express";

import {
    registerUser,
    loginUser,
    logout,
    me
} from "../controllers/authController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

import {
    validateRegister,
    validateLogin
} from "../middleware/validationMiddleware.js";

const router = express.Router();

// Public registration
router.post("/register", validateRegister, registerUser);

// Public login
router.post("/login", validateLogin, loginUser);

// Authenticated user information
router.get("/me", verifyToken, me);

// Logout
router.post("/logout", verifyToken, logout);

export default router;