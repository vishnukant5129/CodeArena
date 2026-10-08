import Submission from "../models/Submission.js";
import Problem from "../models/Problem.js";
import judgeCppSubmission from "../services/judgeService.js"

export const createSubmission = async (req, res) => {
    try {
        const {
            problemId,
            code,
            language,
        } = req.body;

        // 1. Validate request
        if (!problemId || !code || !language) {
            return res.status(400).json({
                success: false,
                message:
                    "Problem ID, code and language are required",
            });
        }

        // 2. Find problem
        const problem = await Problem.findById(problemId);

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "Problem not found",
            });
        }

        // 3. Find language configuration
        const languageConfig = problem.languages.find(
            (lang) => lang.language === language
        );

        if (!languageConfig) {
            return res.status(400).json({
                success: false,
                message: `Language '${language}' is not supported for this problem`,
            });
        }

        // 4. Build problem configuration for judge
        const modifyProblem = {
            functionName: languageConfig.functionName,
            parameters: languageConfig.parameters,
            returnType: languageConfig.returnType,
            language: languageConfig.language,
        };

        console.log("Submit Judge Config:", modifyProblem);

        // 5. Create pending submission
        const submission = await Submission.create({
            user: req.user._id,
            problem: problemId,
            code,
            language,
            status: "Pending",
            totalTestCases: problem.testCases.length,
        });

        // 6. Run judge
        const judgeResult = await judgeCppSubmission(
            modifyProblem,
            problem.testCases,
            code,
            language
        );

        // 7. Update submission
        submission.status = judgeResult.status;

        submission.testCasesPassed =
            judgeResult.passedTestCases;

        submission.totalTestCases =
            judgeResult.totalTestCases;

        submission.executionTime =
            Number.isFinite(judgeResult.executionTime)
                ? judgeResult.executionTime
                : 0;
        submission.errorMessage =
            judgeResult.errorMessage;

        await submission.save();

        // 8. Update user submission count
        req.user.totalSubmissions += 1;

        // 9. Mark problem as solved
        if (judgeResult.status === "Accepted") {
            const alreadySolved = req.user.solvedProblems.some(
                (id) =>
                    id.toString() === problem._id.toString()
            );

            if (!alreadySolved) {
                req.user.solvedProblems.push(problem._id);
            }
        }

        await req.user.save();

        // 10. Send result
        return res.status(201).json({
            success: true,
            message: "Submission judged successfully",
            submission,
        });

    } catch (error) {
        console.error(
            "Create Submission Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to process submission",
        });
    }
};

export const runCode = async (req, res) => {
    try {
        const { problemId, code, language } = req.body;

        // 1. Validate request
        if (!problemId || !code || !language) {
            return res.status(400).json({
                success: false,
                message: "Problem ID, code and language are required",
            });
        }

        // 2. Find problem
        const problem = await Problem.findById(problemId);

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "Problem not found",
            });
        }

        // 3. Find language configuration
        const languageConfig = problem.languages.find(
            (lang) => lang.language === language
        );

        if (!languageConfig) {
            return res.status(400).json({
                success: false,
                message: `Language '${language}' is not supported for this problem`,
            });
        }

        // 4. Currently local judge supports C++ only
        // if (language !== "cpp") {
        //     return res.status(400).json({
        //         success: false,
        //         message: `Run Code currently supports only C++`,
        //     });
        // }

        // 5. Build problem configuration for judge

        // console.log("languageConfig", languageConfig.language);

        const modifyProblem = {
            functionName: languageConfig.functionName,
            parameters: languageConfig.parameters,
            returnType: languageConfig.returnType,
            language: languageConfig.language,
        };

        // console.log("Judge Problem Config:", modifyProblem);

        // 6. Get sample/public test cases
        const sampleTestCases =
            problem.testCases?.filter((tc) => !tc.isHidden) || [];

        const testCasesToRun =
            sampleTestCases.length > 0
                ? sampleTestCases
                : problem.testCases.slice(0, 2);
        // console.log("run code chala gya hai");


        // 7. Run judge
        const judgeResult = await judgeCppSubmission(
            modifyProblem,
            testCasesToRun,
            code,
            language
        );

        // 8. Send result
        return res.status(200).json({
            success: true,
            message: "Code executed on sample test cases",
            submission: {
                status: judgeResult.status,
                testCasesPassed: judgeResult.passedTestCases,
                totalTestCases: judgeResult.totalTestCases,
                executionTime: judgeResult.executionTime,
                errorMessage: judgeResult.errorMessage,
                isRunOnly: true,
            },
        });

    } catch (error) {
        console.error("Run Code Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to run code",
        });
    }
};

export const getMySubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({
            user: req.user._id,
        })
            .populate("problem", "title slug difficulty")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: submissions.length,
            submissions,
        });
    } catch (error) {
        console.error("Get My Submissions Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch submissions",
        });
    }
};

export const getSubmissionById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid submission ID",
            });
        }

        const submission = await Submission.findOne({
            _id: id,
            user: req.user._id,
        }).populate(
            "problem",
            "title slug difficulty description"
        );

        if (!submission) {
            return res.status(404).json({
                success: false,
                message: "Submission not found",
            });
        }

        return res.status(200).json({
            success: true,
            submission,
        });
    } catch (error) {
        console.error("Get Submission Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch submission",
        });
    }
}