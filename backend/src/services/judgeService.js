import generateCppWrapper from "./wrapperGenerator.js";
import runCppCode from "./cppRunner.js";

import generateJavaWrapper from "./generateJavaWrapper.js"
import runJavaCode from "./javaRunner.js"

const normalizeOutput = (output) => {
    if (Array.isArray(output)) {
        output = output.join(" ");
    }

    if (output === null || output === undefined) {
        return "";
    }

    return String(output)
        .trim()
        .split(/\s+/)
        .join(" ");
};

const judgeCppSubmission = async (
    problem,
    testCases,
    code,
    language
) => {
    let passedTestCases = 0;
    let totalExecutionTime = 0;

    for (const testCase of testCases) {
        const result = ""
        // CPP 
        if (language == 'cpp') {
            const cppCode = generateCppWrapper(
                problem,
                testCase,
                code
            );


            result = await runCppCode(cppCode);
        }
        // Java
        if (language == 'java') {
            const javaCode = generateJavaWrapper(
                problem,
                testCase,
                code
            );

            result = await runJavaCode(javaCode);
        }
        // Python
        if (language == 'python') {
            const pythonCode = generatePythonWrapper(
                problem,
                testCase,
                code
            );

            result = await runPythonCode(pythonCode);
        }


        if (result.executionTime !== null) {
            totalExecutionTime += result.executionTime;
        }

        // -----------------------------
        // TIME LIMIT
        // -----------------------------
        if (result.status === "timeout") {
            return {
                status: "Time Limit Exceeded",
                passedTestCases,
                totalTestCases: testCases.length,
                executionTime: totalExecutionTime,
                errorMessage: result.error,
            };
        }

        // -----------------------------
        // COMPILE / RUNTIME ERROR
        // -----------------------------
        if (
            result.status === "compile_error" ||
            result.status === "runtime_error" ||
            result.status === "error"
        ) {
            return {
                status:
                    result.status === "compile_error"
                        ? "Compilation Error"
                        : "Runtime Error",

                passedTestCases,
                totalTestCases: testCases.length,
                executionTime: totalExecutionTime,
                errorMessage: result.error,
            };
        }

        // -----------------------------
        // OUTPUT CHECK
        // -----------------------------
        const actualOutput = normalizeOutput(
            result.output
        );

        const expectedOutput = normalizeOutput(
            testCase.expectedOutput
        );

        if (actualOutput !== expectedOutput) {
            return {
                status: "Wrong Answer",
                passedTestCases,
                totalTestCases: testCases.length,
                executionTime: totalExecutionTime,
                errorMessage: null,
            };
        }

        passedTestCases++;
    }

    // -----------------------------
    // ALL PASSED
    // -----------------------------
    return {
        status: "Accepted",
        passedTestCases,
        totalTestCases: testCases.length,
        executionTime: totalExecutionTime,
        errorMessage: null,
    };
};

export default judgeCppSubmission;