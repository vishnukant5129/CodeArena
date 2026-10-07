// src/services/javaWrapperGenerator.js

/**
 * Java Wrapper Generator
 *
 * Supports user code in both formats:
 *
 * 1. Complete Solution class:
 *
 * class Solution {
 *     public int[] productExceptSelf(int[] nums) {
 *         ...
 *     }
 * }
 *
 * 2. Only method body:
 *
 * int n = nums.length;
 * ...
 * return ans;
 *
 * The generator creates:
 *
 * imports
 * Solution class
 * Main class
 * test case input
 * function call
 * output
 */

export default function generateJavaWrapper(
    problem,
    testCase,
    userCode
) {
    // ==========================================
    // 1. Validation
    // ==========================================

    if (!problem) {
        throw new Error("Problem is required");
    }

    if (!testCase) {
        throw new Error("Test case is required");
    }

    if (!userCode || typeof userCode !== "string") {
        throw new Error("User code is required");
    }

    if (!problem.functionName) {
        throw new Error("Problem functionName is missing");
    }

    if (!problem.returnType) {
        throw new Error("Problem returnType is missing");
    }

    // ==========================================
    // 2. Problem information
    // ==========================================

    const functionName = problem.functionName;
    const returnType = problem.returnType;
    const parameters = problem.parameters || [];
    const input = testCase.input;

    // ==========================================
    // 3. Generate function parameters
    // ==========================================

    const functionParameters = parameters
        .map((parameter) => {
            const { name, type } = parameter;

            return `${type} ${name}`;
        })
        .join(", ");

    // ==========================================
    // 4. Generate test input
    // ==========================================

    const inputCode = generateInputCode(
        parameters,
        input
    );

    // ==========================================
    // 5. Generate output
    // ==========================================

    const outputCode = generateOutputCode(
        returnType
    );

    // ==========================================
    // 6. Clean user code
    // ==========================================

    const cleanedUserCode = cleanUserCode(userCode);

    // ==========================================
    // 7. Generate Solution class
    // ==========================================

    const solutionClass = generateSolutionClass({
        userCode: cleanedUserCode,
        returnType,
        functionName,
        functionParameters
    });

    // ==========================================
    // 8. Generate complete Java program
    // ==========================================

    const javaCode = `
import java.util.*;
import java.lang.*;
import java.io.*;

${solutionClass}


// ==========================================
// GENERATED MAIN
// ==========================================

public class Main {

    public static void main(String[] args) {

        ${inputCode}

        Solution solution = new Solution();

        ${returnType} result =
            solution.${functionName}(${parameters
            .map((parameter) => parameter.name)
            .join(", ")});

        ${outputCode}
    }
}
`;

    return javaCode.trim();
}


// ======================================================
// Clean User Code
// ======================================================

function cleanUserCode(userCode) {

    let code = userCode.trim();

    // ------------------------------------------
    // Remove markdown code fences
    // ------------------------------------------

    code = code.replace(/^```java\s*/i, "");
    code = code.replace(/^```\s*/i, "");
    code = code.replace(/\s*```$/i, "");

    code = code.trim();

    return code;
}


// ======================================================
// Generate Solution Class
// ======================================================

function generateSolutionClass({
    userCode,
    returnType,
    functionName,
    functionParameters
}) {

    // ==========================================
    // CASE 1
    //
    // User already provided:
    //
    // class Solution {
    //     public int[] ...
    // }
    // ==========================================

    if (
        userCode.includes("class Solution")
    ) {

        return userCode;
    }


    // ==========================================
    // CASE 2
    //
    // User provided complete method:
    //
    // public int[] productExceptSelf(...) {
    //     ...
    // }
    // ==========================================

    if (
        userCode.includes(
            `${functionName}(`
        ) &&
        userCode.includes("{") &&
        userCode.includes("}")
    ) {

        return `
class Solution {

    ${userCode}

}
`.trim();
    }


    // ==========================================
    // CASE 3
    //
    // User provided ONLY method body
    // ==========================================

    return `
class Solution {

    public ${returnType} ${functionName}(${functionParameters}) {

        ${userCode}

    }

}
`.trim();
}


// ======================================================
// Generate Input Code
// ======================================================

function generateInputCode(
    parameters,
    input
) {

    if (
        !input ||
        typeof input !== "object" ||
        Array.isArray(input)
    ) {
        throw new Error(
            "Test case input must be an object"
        );
    }

    return parameters
        .map((parameter) => {

            const { name, type } = parameter;

            const value = input[name];

            if (value === undefined) {

                throw new Error(
                    `Missing input value for parameter: ${name}`
                );
            }

            return generateVariableDeclaration(
                name,
                type,
                value
            );
        })
        .join("\n        ");
}


// ======================================================
// Generate Variable Declaration
// ======================================================

function generateVariableDeclaration(
    name,
    type,
    value
) {

    // ==========================================
    // int
    // ==========================================

    if (type === "int") {

        return `int ${name} = ${value};`;
    }


    // ==========================================
    // long
    // ==========================================

    if (type === "long") {

        return `long ${name} = ${value}L;`;
    }


    // ==========================================
    // double
    // ==========================================

    if (type === "double") {

        return `double ${name} = ${value};`;
    }


    // ==========================================
    // float
    // ==========================================

    if (type === "float") {

        return `float ${name} = ${value}f;`;
    }


    // ==========================================
    // boolean
    // ==========================================

    if (type === "boolean") {

        return `boolean ${name} = ${value};`;
    }


    // ==========================================
    // String
    // ==========================================

    if (type === "String") {

        return `String ${name} = ${JSON.stringify(value)};`;
    }


    // ==========================================
    // int[]
    // ==========================================

    if (type === "int[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `int[] ${name} = ${formatIntArray(value)};`;
    }


    // ==========================================
    // long[]
    // ==========================================

    if (type === "long[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `long[] ${name} = ${formatLongArray(value)};`;
    }


    // ==========================================
    // double[]
    // ==========================================

    if (type === "double[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `double[] ${name} = ${formatDoubleArray(value)};`;
    }


    // ==========================================
    // float[]
    // ==========================================

    if (type === "float[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `float[] ${name} = ${formatFloatArray(value)};`;
    }


    // ==========================================
    // String[]
    // ==========================================

    if (type === "String[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        const formatted = value
            .map((item) =>
                JSON.stringify(item)
            )
            .join(", ");

        return `String[] ${name} = {${formatted}};`;
    }


    // ==========================================
    // Unsupported
    // ==========================================

    throw new Error(
        `Unsupported parameter type: ${type}`
    );
}


// ======================================================
// Format int[]
// ======================================================

function formatIntArray(values) {

    return `{${values.join(", ")}}`;
}


// ======================================================
// Format long[]
// ======================================================

function formatLongArray(values) {

    return `{${values
        .map((value) => `${value}L`)
        .join(", ")}}`;
}


// ======================================================
// Format double[]
// ======================================================

function formatDoubleArray(values) {

    return `{${values.join(", ")}}`;
}


// ======================================================
// Format float[]
// ======================================================

function formatFloatArray(values) {

    return `{${values
        .map((value) => `${value}f`)
        .join(", ")}}`;
}


// ======================================================
// Generate Output Code
// ======================================================

function generateOutputCode(returnType) {

    // ==========================================
    // Arrays
    // ==========================================

    if (
        returnType === "int[]" ||
        returnType === "long[]" ||
        returnType === "double[]" ||
        returnType === "float[]" ||
        returnType === "String[]"
    ) {

        return `
        System.out.println(
            Arrays.toString(result)
        );
        `;
    }


    // ==========================================
    // Primitive / String
    // ==========================================

    if (
        returnType === "String" ||
        returnType === "int" ||
        returnType === "long" ||
        returnType === "double" ||
        returnType === "float" ||
        returnType === "boolean"
    ) {

        return `
        System.out.println(result);
        `;
    }


    // ==========================================
    // Unsupported
    // ==========================================

    throw new Error(
        `Unsupported return type: ${returnType}`
    );
}