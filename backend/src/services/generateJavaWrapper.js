// src/services/javaWrapperGenerator.js

/**
 * Generate a complete Java program from:
 *
 * problem  -> Problem document from MongoDB
 * testCase -> One test case from problem.testCases
 * userCode -> Code written by the user
 *
 * The user only submits the function body.
 *
 * This function generates:
 *
 * import statements
 *
 * class Solution {
 *
 *     public:
 *         returnType functionName(parameters) {
 *
 *             USER CODE
 *
 *         }
 * }
 *
 * public class Main {
 *
 *     public static void main(String[] args) {
 *
 *         test case input
 *         call function
 *         print result
 *
 *     }
 * }
 */


export default function generateJavaWrapper(
    problem,
    testCase,
    userCode
) {

    // ==========================================
    // 1. Basic validation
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
    // 2. Extract problem information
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
    // 4. Generate test case variable declarations
    // ==========================================

    const inputCode =
        generateInputCode(
            parameters,
            input
        );


    // ==========================================
    // 5. Generate output code
    // ==========================================

    const outputCode =
        generateOutputCode(returnType);


    // ==========================================
    // 6. Generate complete Java program
    // ==========================================

    const javaCode = `

import java.util.*;
import java.lang.*;
import java.io.*;


// ==========================================
// USER SOLUTION
// ==========================================

class Solution {

    public ${returnType} ${functionName}(${functionParameters}) {

        ${userCode}

    }

}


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
// Generate input variables
// ======================================================

function generateInputCode(parameters, input) {

    if (!input || typeof input !== "object") {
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
// Generate individual variable
// ======================================================

function generateVariableDeclaration(
    name,
    type,
    value
) {

    // -----------------------------------------
    // int
    // -----------------------------------------

    if (type === "int") {

        return `int ${name} = ${value};`;
    }


    // -----------------------------------------
    // long
    // -----------------------------------------

    if (type === "long") {

        return `long ${name} = ${value}L;`;
    }


    // -----------------------------------------
    // double
    // -----------------------------------------

    if (type === "double") {

        return `double ${name} = ${value};`;
    }


    // -----------------------------------------
    // float
    // -----------------------------------------

    if (type === "float") {

        return `float ${name} = ${value}f;`;
    }


    // -----------------------------------------
    // boolean
    // -----------------------------------------

    if (type === "boolean") {

        return `boolean ${name} = ${value};`;
    }


    // -----------------------------------------
    // String
    // -----------------------------------------

    if (type === "String") {

        return `String ${name} = ${JSON.stringify(value)};`;
    }


    // -----------------------------------------
    // int[]
    // -----------------------------------------

    if (type === "int[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `int[] ${name} = ${formatIntArray(value)};`;
    }


    // -----------------------------------------
    // long[]
    // -----------------------------------------

    if (type === "long[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `long[] ${name} = ${formatLongArray(value)};`;
    }


    // -----------------------------------------
    // double[]
    // -----------------------------------------

    if (type === "double[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `double[] ${name} = ${formatDoubleArray(value)};`;
    }


    // -----------------------------------------
    // float[]
    // -----------------------------------------

    if (type === "float[]") {

        if (!Array.isArray(value)) {

            throw new Error(
                `${name} must be an array`
            );
        }

        return `float[] ${name} = ${formatFloatArray(value)};`;
    }


    // -----------------------------------------
    // String[]
    // -----------------------------------------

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


    // -----------------------------------------
    // Unsupported type
    // -----------------------------------------

    throw new Error(
        `Unsupported parameter type: ${type}`
    );
}


// ======================================================
// Format int array
// ======================================================

function formatIntArray(values) {

    const formatted = values
        .map((value) => value)
        .join(", ");

    return `{${formatted}}`;
}


// ======================================================
// Format long array
// ======================================================

function formatLongArray(values) {

    const formatted = values
        .map((value) => `${value}L`)
        .join(", ");

    return `{${formatted}}`;
}


// ======================================================
// Format double array
// ======================================================

function formatDoubleArray(values) {

    const formatted = values
        .map((value) => value)
        .join(", ");

    return `{${formatted}}`;
}


// ======================================================
// Format float array
// ======================================================

function formatFloatArray(values) {

    const formatted = values
        .map((value) => `${value}f`)
        .join(", ");

    return `{${formatted}}`;
}


// ======================================================
// Generate output code
// ======================================================

function generateOutputCode(returnType) {

    // -----------------------------------------
    // int[]
    // -----------------------------------------

    if (returnType === "int[]") {

        return `
        System.out.println(
            Arrays.toString(result)
        );
        `;
    }


    // -----------------------------------------
    // long[]
    // -----------------------------------------

    if (returnType === "long[]") {

        return `
        System.out.println(
            Arrays.toString(result)
        );
        `;
    }


    // -----------------------------------------
    // double[]
    // -----------------------------------------

    if (returnType === "double[]") {

        return `
        System.out.println(
            Arrays.toString(result)
        );
        `;
    }


    // -----------------------------------------
    // float[]
    // -----------------------------------------

    if (returnType === "float[]") {

        return `
        System.out.println(
            Arrays.toString(result)
        );
        `;
    }


    // -----------------------------------------
    // String[]
    // -----------------------------------------

    if (returnType === "String[]") {

        return `
        System.out.println(
            Arrays.toString(result)
        );
        `;
    }


    // -----------------------------------------
    // String
    // -----------------------------------------

    if (returnType === "String") {

        return `
        System.out.println(result);
        `;
    }


    // -----------------------------------------
    // int
    // -----------------------------------------

    if (returnType === "int") {

        return `
        System.out.println(result);
        `;
    }


    // -----------------------------------------
    // long
    // -----------------------------------------

    if (returnType === "long") {

        return `
        System.out.println(result);
        `;
    }


    // -----------------------------------------
    // double
    // -----------------------------------------

    if (returnType === "double") {

        return `
        System.out.println(result);
        `;
    }


    // -----------------------------------------
    // float
    // -----------------------------------------

    if (returnType === "float") {

        return `
        System.out.println(result);
        `;
    }


    // -----------------------------------------
    // boolean
    // -----------------------------------------

    if (returnType === "boolean") {

        return `
        System.out.println(result);
        `;
    }


    // -----------------------------------------
    // Unsupported return type
    // -----------------------------------------

    throw new Error(
        `Unsupported return type: ${returnType}`
    );
}