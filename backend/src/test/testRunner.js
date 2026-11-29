import runCppCode from "../services/cppRunner.js";

const code = `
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

    vector<int> twoSum(vector<int>& nums, int target) {

        
unordered_map<int, int> numMap;

for (int i = 0; i < nums.size(); i++) {

    int complement = target - nums[i];

    if (numMap.find(complement) != numMap.end()) {
        return {numMap[complement], i};
    }

    numMap[nums[i]] = i;
}

return {};


    }

};


// ==========================================
// GENERATED MAIN
// ==========================================

int main() {

    vector<int> nums = {2, 7, 11, 15};
    int target = 9;

    Solution solution;

    vector<int> result =
        solution.twoSum(nums, target);

    
    for (int i = 0; i < result.size(); i++) {

        if (i > 0) {
            cout << " ";
        }

        cout << result[i];
    }

    cout << endl;
        

    return 0;
}
`;


const result = await runCppCode(code);

console.log(result)