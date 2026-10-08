import express from "express";

import {
    createSubmission,
    runCode,
    getMySubmissions,
    getSubmissionById,
} from "../controllers/submissionController.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/run",
    protect,
    runCode
);

router.post(
    "/",
    protect,
    createSubmission
);

router.get(
    "/my",
    protect,
    getMySubmissions
);

router.get(
    "/:id",
    protect,
    validateObjectId("id"),
    getSubmissionById
);

export default router;