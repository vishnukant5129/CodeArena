import {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
} from "../services/authService.js";

// Register
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const user = await registerUser({
            username,
            email,
            password,
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user,
        });
    } catch (error) {
        console.error("Register Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Registration failed",
        });
    }
};

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const { user, token } = await loginUser({
            email,
            password,
        });

        // Store JWT in HTTP-only cookie
        const isProduction = process.env.NODE_ENV === "production";

        res.cookie("token", token, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user,
        });
    } catch (error) {
        console.error("Login Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Login failed",
        });
    }
};

// User Profile
export const userProfile = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            username: req.user.username,
            email: req.user.email,
            solvedProblems: req.user.solvedProblems,
            totalSubmissions: req.user.totalSubmissions,
            role: req.user.role,
        },
    });
};

// Logout
export const logout = async (req, res) => {
    const isProduction = process.env.NODE_ENV === "production";

    res.clearCookie("token", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};

// Forgot Password
export const forgotPasswordController = async (req, res) => {
    try {
        const { email } = req.body;

        const resetToken = await forgotPassword(email);

        return res.status(200).json({
            success: true,
            message:
                "If an account exists with this email, a password reset link has been generated.",
            resetToken,
        });
    } catch (error) {
        console.error("Forgot Password Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: "Something went wrong",
        });
    }
};

// Reset Password
export const resetPasswordController = async (req, res) => {
    try {
        const { token } = req.params;
        const { newPassword } = req.body;

        await resetPassword(token, newPassword);

        return res.status(200).json({
            success: true,
            message: "Password reset successful",
        });
    } catch (error) {
        console.error("Reset Password Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Password reset failed",
        });
    }
};