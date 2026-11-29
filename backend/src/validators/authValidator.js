import { z } from "zod";

// Register
export const registerSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, "Username must be at least 3 characters")
        .max(30, "Username must not exceed 30 characters"),

    email: z
        .string()
        .trim()
        .email("Please enter a valid email address")
        .transform((email) => email.toLowerCase()),

    password: z
        .string()
        .min(6, "Password must be at least 6 characters")
        .max(100, "Password is too long"),
}).strict();

// Login
export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email address")
        .transform((email) => email.toLowerCase()),

    password: z
        .string()
        .min(1, "Password is required")
        .max(100, "Password is too long"),
}).strict();

// Forgot password
export const forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email address")
        .transform((email) => email.toLowerCase()),
}).strict();

// Reset password
export const resetPasswordSchema = z.object({
    newPassword: z
        .string()
        .min(6, "Password must be at least 6 characters")
        .max(100, "Password is too long"),
}).strict();