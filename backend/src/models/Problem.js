import mongoose from "mongoose";


// ======================================================
// TEST CASE
// ======================================================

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


// ======================================================
// EXAMPLE
// ======================================================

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


// ======================================================
// PARAMETER
// ======================================================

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


// ======================================================
// LANGUAGE CONFIGURATION
// ======================================================

const languageConfigSchema = new mongoose.Schema(
    {
        // Example:
        // cpp
        // java
        // python
        // javascript

        language: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },

        // Function / method name
        functionName: {
            type: String,
            required: true,
        },

        // Parameters for this language
        parameters: {
            type: [parameterSchema],
            default: [],
        },

        // Return type for this language
        returnType: {
            type: String,
            required: true,
        },

        // Code shown in editor
        starterCode: {
            type: String,
            required: true,
        },

        // Optional complete template
        // Useful when different languages
        // require different wrappers.
        template: {
            type: String,
            default: "",
        },

        // Whether this language is currently enabled
        enabled: {
            type: Boolean,
            default: true,
        },
    },
    {
        _id: false,
    }
);


// ======================================================
// PROBLEM SCHEMA
// ======================================================

const problemSchema = new mongoose.Schema(
    {

        // ==================================================
        // BASIC INFORMATION
        // ==================================================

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


        // ==================================================
        // EXAMPLES
        // ==================================================

        examples: {
            type: [exampleSchema],
            default: [],
        },


        // ==================================================
        // TEST CASES
        // ==================================================

        testCases: {
            type: [testCaseSchema],
            default: [],
        },


        // ==================================================
        // SUPPORTED LANGUAGES
        // ==================================================

        languages: {
            type: [languageConfigSchema],
            default: [],
        },

    },

    {
        timestamps: true,
    }
);


const Problem = mongoose.model(
    "Problem",
    problemSchema
);


export default Problem;