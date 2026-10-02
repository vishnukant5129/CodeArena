import Problem from "../models/Problem.js";

export const createProblem = async (req, res) => {
    try {
        const {
            title,
            slug,
            description,
            difficulty,
            tags,
            constraints,
            examples,
            starterCode,
            testCases,
        } = req.body;

        // Basic validation
        if (!title || !slug || !description || !difficulty) {
            return res.status(400).json({
                success: false,
                message:
                    "Title, slug, description and difficulty are required",
            });
        }

        // Check duplicate slug
        const existingProblem = await Problem.findOne({ slug });

        if (existingProblem) {
            return res.status(409).json({
                success: false,
                message: "Problem with this slug already exists",
            });
        }

        const problem = await Problem.create({
            title,
            slug,
            description,
            difficulty,
            tags,
            constraints,
            examples,
            starterCode,
            testCases,
        });

        return res.status(201).json({
            success: true,
            message: "Problem created successfully",
            problem,
        });
    } catch (error) {
        console.error("Create Problem Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create problem",
        });
    }
};

export const getProblems = async (req, res) => {
    try {
        const problems = await Problem.find()
            .select(
                "title slug difficulty tags solvedCount createdAt"
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: problems.length,
            problems,
        });
    } catch (error) {
        console.error("Get Problems Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch problems",
        });
    }
};

export const getProblemById = async (req, res) => {
    try {
        const { id } = req.params;

        const problem = await Problem.findById(id);

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "Problem not found",
            });
        }

        return res.status(200).json({
            success: true,
            problem,
        });
    } catch (error) {
        console.error("Get Problem Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch problem",
        });
    }
};

export const updateProblem = async (req, res) => {
    try {
        const { id } = req.params;

        const problem = await Problem.findById(id);

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "Problem not found",
            });
        }

        const {
            title,
            slug,
            description,
            difficulty,
            tags,
            constraints,
            examples,
            starterCode,
            testCases,
        } = req.body;

        // Update only fields that were provided
        if (title !== undefined) problem.title = title;
        if (slug !== undefined) problem.slug = slug;
        if (description !== undefined) problem.description = description;
        if (difficulty !== undefined) problem.difficulty = difficulty;
        if (tags !== undefined) problem.tags = tags;
        if (constraints !== undefined) problem.constraints = constraints;
        if (examples !== undefined) problem.examples = examples;
        if (starterCode !== undefined) problem.starterCode = starterCode;
        if (testCases !== undefined) problem.testCases = testCases;

        await problem.save();

        return res.status(200).json({
            success: true,
            message: "Problem updated successfully",
            problem,
        });
    } catch (error) {
        console.error("Update Problem Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update problem",
        });
    }
};

export const deleteProblem = async (req, res) => {
    try {
        const { id } = req.params;

        const problem = await Problem.findByIdAndDelete(id);

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "Problem not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Problem deleted successfully",
        });
    } catch (error) {
        console.error("Delete Problem Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete problem",
        });
    }
};