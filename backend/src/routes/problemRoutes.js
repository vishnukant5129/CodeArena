import express from "express";

import {
    createProblem,
    getProblems,
    getProblemById,
    updateProblem,
    deleteProblem,
} from "../controllers/problemController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    adminOnly,
    createProblem
);

router.get(
    "/",
    getProblems
);

router.get(
    "/:id",
    getProblemById
);

router.put(
    "/:id",
    protect,
    adminOnly,
    updateProblem
);

router.delete(
    "/:id",
    protect,
    adminOnly,
    deleteProblem
);

export default router;