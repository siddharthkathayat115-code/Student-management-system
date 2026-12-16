import express from "express";
import { registerUser, loginUser, me, logout } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { validateRegister, validateLogin } from "../middleware/validationMiddleware.js";

const router = express.Router();

router.post("/register", validateRegister, registerUser);
router.post("/login", validateLogin, loginUser);
router.post("/logout", logout);
router.get("/me", verifyToken, me);

export default router;
