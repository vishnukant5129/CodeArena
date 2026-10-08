import { z } from "zod";

// ======================================================
// EXAMPLE
// ======================================================

const exampleSchema = z.object({
    input: z.any(),
    output: z.any(),
    explanation: z.string().optional(),
});

// ======================================================
// TEST CASE
// ======================================================

const testCaseSchema = z.object({
    input: z.any(),
    expectedOutput: z.any(),
    isHidden: z.boolean().optional(),
});

// ======================================================
// PARAMETER
// ======================================================

const parameterSchema = z.object({
    name: z.string().trim().min(1, "Parameter name is required"),

    type: z.string().trim().min(1, "Parameter type is required"),
});

// ======================================================
// LANGUAGE CONFIGURATION
// ======================================================

const languageConfigSchema = z.object({
    language: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Language is required"),

    functionName: z
        .string()
        .trim()
        .min(1, "Function name is required"),

    parameters: z.array(parameterSchema).optional(),

    returnType: z
        .string()
        .trim()
        .min(1, "Return type is required"),

    starterCode: z
        .string()
        .min(1, "Starter code is required"),

    template: z.string().optional(),

    enabled: z.boolean().optional(),
});

// ======================================================
// CREATE PROBLEM
// ======================================================

export const createProblemSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Title is required")
        .max(200, "Title is too long"),

    slug: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Slug is required")
        .max(200, "Slug is too long"),

    description: z
        .string()
        .trim()
        .min(1, "Description is required"),

    difficulty: z.enum(["Easy", "Medium", "Hard"]),

    tags: z.array(z.string().trim()).optional(),

    constraints: z.array(z.string().trim()).optional(),

    examples: z.array(exampleSchema).optional(),

    testCases: z.array(testCaseSchema).optional(),

    languages: z.array(languageConfigSchema).optional(),
});

// ======================================================
// UPDATE PROBLEM
// ======================================================

export const updateProblemSchema =
    createProblemSchema.partial();