import { generateCppWrapper } from "../services/wrapperGenerator.js";

const problem = {
    functionName: "twoSum",

    parameters: [
        {
            name: "nums",
            type: "vector<int>"
        },
        {
            name: "target",
            type: "int"
        }
    ],

    returnType: "vector<int>"
};

const testCase = {
    input: {
        nums: [2, 7, 11, 15],
        target: 9
    },

    expectedOutput: [0, 1],

    isHidden: false
};

const userCode = `
unordered_map<int, int> numMap;

for (int i = 0; i < nums.size(); i++) {

    int complement = target - nums[i];

    if (numMap.find(complement) != numMap.end()) {
        return {numMap[complement], i};
    }

    numMap[nums[i]] = i;
}

return {};
`;

const cppCode = generateCppWrapper(
    problem,
    testCase,
    userCode
);

// console.log("testWrapper", cppCode);