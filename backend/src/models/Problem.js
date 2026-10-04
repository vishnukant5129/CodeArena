import mongoose from "mongoose";

const testCaseSchema = new mongoose.Schema(
    {
        input: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },

        expectedOutput: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },

        isHidden: {
            type: Boolean,
            default: true,
        },
    },
    {
        _id: false,
    }
);

const exampleSchema = new mongoose.Schema(
    {
        input: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },

        output: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },

        explanation: {
            type: String,
            default: "",
        },
    },
    {
        _id: false,
    }
);

const parameterSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        type: {
            type: String,
            required: true,
        },
    },
    {
        _id: false,
    }
);

const problemSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },

        description: {
            type: String,
            required: true,
        },

        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: true,
        },

        tags: {
            type: [String],
            default: [],
        },

        constraints: {
            type: [String],
            default: [],
        },

        // =========================
        // FUNCTION INFORMATION
        // =========================

        functionName: {
            type: String,
            required: true,
        },

        parameters: {
            type: [parameterSchema],
            default: [],
        },

        returnType: {
            type: String,
            required: true,
        },

        // =========================
        // EXAMPLES
        // =========================

        examples: {
            type: [exampleSchema],
            default: [],
        },

        // =========================
        // HIDDEN / PUBLIC TEST CASES
        // =========================

        testCases: {
            type: [testCaseSchema],
            default: [],
        },

        // =========================
        // STARTER CODE
        // =========================

        starterCode: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const Problem = mongoose.model("Problem", problemSchema);

export default Problem;