import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const requireString = (value, field) => {
    if (typeof value !== "string" || value.trim().length === 0) {
        const error = new Error(`Invalid ${field}`);
        error.statusCode = 400;
        throw error;
    }

    return value;
};

const normalizeEmail = (email) =>
    requireString(email, "email").trim().toLowerCase();

export const registerUser = async ({ username, email, password }) => {

    username = requireString(username, "username").trim();
    email = requireString(email, "email").trim().toLowerCase();
    password = requireString(password, "password");

    // Check existing username
    const existingUsername = await User.findOne({ username });

    if (existingUsername) {
        throw new Error("Username already exists");
    }

    // Check existing email
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
        throw new Error("Email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
        username,
        email,
        password: hashedPassword,
    });

    return {
        id: user._id,
        username: user.username,
        email: user.email,
    };
};

export const loginUser = async ({ email, password }) => {
    // Find user and explicitly include password
    email = normalizeEmail(email);
    password = requireString(password, "password");

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Compare entered password with hashed password
    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Generate JWT
    const token = jwt.sign(
        {
            userId: user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
        }
    );

    return {
        token,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        },
    };
};

export const forgotPassword = async (email) => {
    email = normalizeEmail(email);

    const user = await User.findOne({ email });

    // Security: email exist karta hai ya nahi,
    // same response dena better hai.
    if (!user) {
        return;
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    user.resetPasswordToken = hashedToken;

    user.resetPasswordExpiresAt = new Date(
        Date.now() + 15 * 60 * 1000
    );

    await user.save();

    return resetToken;
};

export const resetPassword = async (token, newPassword) => {
    token = requireString(token, "token");
    newPassword = requireString(newPassword, "newPassword");

    if (!/^[a-f0-9]{64}$/i.test(token)) {
        const error = new Error("Invalid or expired reset token");
        error.statusCode = 400;
        throw error;
    }

    const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpiresAt: {
            $gt: new Date(),
        },
    }).select("+password +resetPasswordToken +resetPasswordExpiresAt");

    if (!user) {
        const error = new Error("Invalid or expired reset token");
        error.statusCode = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    user.password = hashedPassword;

    // Token ko one-time use banate hain
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiresAt = undefined;

    await user.save();

    return {
        message: "Password reset successful",
    };
};