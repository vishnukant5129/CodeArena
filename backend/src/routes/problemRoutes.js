import express from "express";
import { validateObjectId } from "../middleware/validateObjectId.js";

import {
    createProblem,
    getProblems,
    getProblemById,
    updateProblem,
    deleteProblem,
} from "../controllers/problemController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

import { validate } from "../middleware/validation.js";

import {
    createProblemSchema,
    updateProblemSchema,
} from "../validators/problemValidator.js";

const router = express.Router();

router.post(
    "/",
    protect,
    adminOnly,
    validate(createProblemSchema),
    createProblem
);

router.get(
    "/",
    getProblems
);

router.get(
    "/:id",
    validateObjectId("id"),
    getProblemById
);

router.put(
    "/:id",
    protect,
    adminOnly,
    validateObjectId("id"),
    validate(updateProblemSchema),
    updateProblem
);

router.delete(
    "/:id",
    protect,
    adminOnly,
    deleteProblem
);

export default router;