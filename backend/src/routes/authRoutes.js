import express from "express";

import {
    register,
    login,
    userProfile,
    logout,
    forgotPasswordController,
    resetPasswordController
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/userProfile", protect, userProfile);
router.post("/logout", logout);
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password/:token", resetPasswordController);

export default router;