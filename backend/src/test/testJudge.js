import judgeCppSubmission from "../services/judgeService.js";

const code = `
#include <iostream>
using namespace std;

int main() {

    int a, b;

    cin >> a >> b;

    cout << a + b;

    return 0;
}
`;

const testCases = [
    {
        input: "2 3\n",
        expectedOutput: "5",
    },
    {
        input: "10 20\n",
        expectedOutput: "30",
    },
    {
        input: "100 200\n",
        expectedOutput: "300",
    },
];

const result = await judgeCppSubmission(
    code,
    testCases
);

console.log(result);