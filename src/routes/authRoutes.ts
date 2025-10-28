import express from "express";
import { register, login, getProfile, updateProfile, forgotPassword, resetPassword, logout } from "../controllers/authController";
import { verifyToken } from "../middleware/authMiddleware";

const router = express.Router();

// Auth
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout)

// Profile
router.get("/profile", verifyToken, getProfile);
router.put("/profile", verifyToken, updateProfile);

// Forgot password
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;
