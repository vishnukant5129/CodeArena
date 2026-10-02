import mongoose from "mongoose";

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

        tags: [
            {
                type: String,
            },
        ],

        constraints: [
            {
                type: String,
            },
        ],

        examples: [
            {
                input: String,
                output: String,
                explanation: String,
            },
        ],

        starterCode: {
            type: String,
            default: "",
        },

        testCases: [
            {
                input: {
                    type: String,
                    required: true,
                },

                expectedOutput: {
                    type: String,
                    required: true,
                },

                isHidden: {
                    type: Boolean,
                    default: true,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Problem = mongoose.model("Problem", problemSchema);

export default Problem;