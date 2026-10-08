import express from "express";

import {
    registerSchema,
    loginSchema,
    forgotPasswordSchema,
    resetPasswordSchema,
} from "../validators/authValidator.js";

import {
    register,
    login,
    userProfile,
    logout,
    forgotPasswordController,
    resetPasswordController
} from "../controllers/authController.js"

import { validate } from "../middleware/validation.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/userProfile", protect, userProfile);
router.post("/logout", logout);
router.post(
    "/forgot-password",
    validate(forgotPasswordSchema),
    forgotPasswordController
);
router.post(
    "/reset-password/:token",
    validate(resetPasswordSchema),
    resetPasswordController
);

export default router;