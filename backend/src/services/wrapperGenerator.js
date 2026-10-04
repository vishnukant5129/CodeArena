// src/services/wrapperGenerator.js

/**
 * Generate a complete C++ program from:
 *
 * problem   -> Problem document from MongoDB
 * testCase  -> One test case from problem.testCases
 * userCode  -> Code written by the user
 *
 * The user only submits the function body.
 * This function generates:
 *
 * #include ...
 * using namespace std;
 *
 * class Solution {
 * public:
 *     returnType functionName(parameters) {
 *         USER CODE
 *     }
 * };
 *
 * int main() {
 *     test case input
 *     call function
 *     print result
 * }
 */

export default function generateCppWrapper(problem, testCase, userCode) {
    // -----------------------------------------
    // 1. Basic validation
    // -----------------------------------------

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

    // console.log("problem", problem)
    // console.log("testCase", testCase)
    // console.log("userCode", userCode)
    // -----------------------------------------
    // 2. Extract problem information
    // -----------------------------------------

    const functionName = problem.functionName;

    const returnType = problem.returnType;

    const parameters = problem.parameters || [];

    const input = testCase.input;

    // -----------------------------------------
    // 3. Generate function parameters
    // -----------------------------------------

    const functionParameters = parameters
        .map((parameter) => {
            const { name, type } = parameter;

            // vector<int> parameters
            if (type === "vector<int>") {
                return `vector<int>& ${name}`;
            }

            // string parameters
            if (type === "string") {
                return `string& ${name}`;
            }

            // vector<string>
            if (type === "vector<string>") {
                return `vector<string>& ${name}`;
            }

            // Normal primitive types
            return `${type} ${name}`;
        })
        .join(", ");

    // -----------------------------------------
    // 4. Generate test case variable declarations
    // -----------------------------------------

    const inputCode = generateInputCode(parameters, input);

    // -----------------------------------------
    // 5. Generate output code
    // -----------------------------------------

    const outputCode = generateOutputCode(returnType);

    // -----------------------------------------
    // 6. Generate complete C++ program
    // -----------------------------------------

    const cppCode = `
#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <map>
#include <set>
#include <algorithm>
#include <cmath>

using namespace std;


// ==========================================
// USER SOLUTION
// ==========================================

class Solution {

public:

    ${returnType} ${functionName}(${functionParameters}) {

        ${userCode}

    }

};


// ==========================================
// GENERATED MAIN
// ==========================================

int main() {

    ${inputCode}

    Solution solution;

    ${returnType} result =
        solution.${functionName}(${parameters
            .map((parameter) => parameter.name)
            .join(", ")});

    ${outputCode}

    return 0;
}
`;

    return cppCode.trim();
}


// ======================================================
// Generate input variables
// ======================================================

function generateInputCode(parameters, input) {
    if (!input || typeof input !== "object") {
        throw new Error("Test case input must be an object");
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
        .join("\n    ");
}


// ======================================================
// Generate individual variable
// ======================================================

function generateVariableDeclaration(name, type, value) {

    // -----------------------------------------
    // int
    // -----------------------------------------

    if (type === "int") {
        return `int ${name} = ${value};`;
    }

    // -----------------------------------------
    // long long
    // -----------------------------------------

    if (type === "long long") {
        return `long long ${name} = ${value}LL;`;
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
        return `float ${name} = ${value};`;
    }

    // -----------------------------------------
    // string
    // -----------------------------------------

    if (type === "string") {
        return `string ${name} = ${JSON.stringify(value)};`;
    }

    // -----------------------------------------
    // vector<int>
    // -----------------------------------------

    if (type === "vector<int>") {

        if (!Array.isArray(value)) {
            throw new Error(
                `${name} must be an array`
            );
        }

        return `vector<int> ${name} = ${formatVector(value)};`;
    }

    // -----------------------------------------
    // vector<long long>
    // -----------------------------------------

    if (type === "vector<long long>") {

        if (!Array.isArray(value)) {
            throw new Error(
                `${name} must be an array`
            );
        }

        return `vector<long long> ${name} = ${formatVector(
            value,
            true
        )};`;
    }

    // -----------------------------------------
    // vector<double>
    // -----------------------------------------

    if (type === "vector<double>") {

        if (!Array.isArray(value)) {
            throw new Error(
                `${name} must be an array`
            );
        }

        return `vector<double> ${name} = ${formatVector(value)};`;
    }

    // -----------------------------------------
    // vector<string>
    // -----------------------------------------

    if (type === "vector<string>") {

        if (!Array.isArray(value)) {
            throw new Error(
                `${name} must be an array`
            );
        }

        const formatted = value
            .map((item) => JSON.stringify(item))
            .join(", ");

        return `vector<string> ${name} = {${formatted}};`;
    }

    // -----------------------------------------
    // Unsupported type
    // -----------------------------------------

    throw new Error(
        `Unsupported parameter type: ${type}`
    );
}


// ======================================================
// Format vector
// ======================================================

function formatVector(values, longLong = false) {

    const formatted = values
        .map((value) => {
            if (longLong) {
                return `${value}LL`;
            }

            return value;
        })
        .join(", ");

    return `{${formatted}}`;
}


// ======================================================
// Generate output code
// ======================================================

function generateOutputCode(returnType) {

    // -----------------------------------------
    // vector<int>
    // -----------------------------------------

    if (returnType === "vector<int>") {

        return `
    for (int i = 0; i < result.size(); i++) {

        if (i > 0) {
            cout << " ";
        }

        cout << result[i];
    }

    cout << endl;
        `;
    }

    // -----------------------------------------
    // vector<long long>
    // -----------------------------------------

    if (returnType === "vector<long long>") {

        return `
    for (int i = 0; i < result.size(); i++) {

        if (i > 0) {
            cout << " ";
        }

        cout << result[i];
    }

    cout << endl;
        `;
    }

    // -----------------------------------------
    // vector<string>
    // -----------------------------------------

    if (returnType === "vector<string>") {

        return `
    for (int i = 0; i < result.size(); i++) {

        if (i > 0) {
            cout << " ";
        }

        cout << result[i];
    }

    cout << endl;
        `;
    }

    // -----------------------------------------
    // string
    // -----------------------------------------

    if (returnType === "string") {

        return `
    cout << result << endl;
        `;
    }

    // -----------------------------------------
    // int
    // -----------------------------------------

    if (returnType === "int") {

        return `
    cout << result << endl;
        `;
    }

    // -----------------------------------------
    // long long
    // -----------------------------------------

    if (returnType === "long long") {

        return `
    cout << result << endl;
        `;
    }

    // -----------------------------------------
    // double
    // -----------------------------------------

    if (returnType === "double") {

        return `
    cout << result << endl;
        `;
    }

    // -----------------------------------------
    // float
    // -----------------------------------------

    if (returnType === "float") {

        return `
    cout << result << endl;
        `;
    }

    throw new Error(
        `Unsupported return type: ${returnType}`
    );
}

