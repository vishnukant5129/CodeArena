import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        problem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Problem",
            required: true,
        },

        code: {
            type: String,
            required: true,
        },

        language: {
            type: String,
            enum: ["cpp", "javascript", "python", "java"],
            required: true,
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Running",
                "Accepted",
                "Wrong Answer",
                "Time Limit Exceeded",
                "Runtime Error",
                "Compilation Error",
            ],
            default: "Pending",
        },

        executionTime: {
            type: Number,
            default: null,
        },

        memoryUsed: {
            type: Number,
            default: null,
        },

        testCasesPassed: {
            type: Number,
            default: 0,
        },

        totalTestCases: {
            type: Number,
            default: 0,
        },

        errorMessage: {
            type: String,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const Submission = mongoose.model(
    "Submission",
    submissionSchema
);

export default Submission;