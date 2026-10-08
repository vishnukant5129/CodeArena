import express from "express";
import cors from "cors";
import helmet from "helmet";
import {
  apiLimiter,
  authLimiter,
  submissionLimiter
} from "./middleware/rateLimiter/rateLimiter.js";

import dotenv from "dotenv";
import cookieParser from "cookie-parser"; ''

import authRoutes from "./routes/authRoutes.js"
import problemRoutes from "./routes/problemRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";

import connectDB from "./config/db.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Connect MongoDB
connectDB();

// Middleware

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/problems", apiLimiter, problemRoutes);
app.use("/api/submissions", submissionLimiter, submissionRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "CodeArena backend is running",
  });
});

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "CodeArena backend is running2",
  })
})
// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});