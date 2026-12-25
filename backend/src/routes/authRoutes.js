
import express from "express";

import {
    registerUser,
    loginUser,
    logout,
    me,
    updateProfilePicture
} from "../controllers/authController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

import {
    validateRegister,
    validateLogin
} from "../middleware/validationMiddleware.js";

import {
    uploadProfilePicture
} from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
    "/register",
    uploadProfilePicture,
    validateRegister,
    registerUser
);

router.post("/login", validateLogin, loginUser);

router.get("/me", verifyToken, me);

router.patch(
    "/me/profile-picture",
    verifyToken,
    uploadProfilePicture,
    updateProfilePicture
);

router.post("/logout", verifyToken, logout);

export default router;
