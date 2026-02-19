//Count of subsets with sum equal to target using Recursion
/*
Examples: 

Input: arr[] = [1, 2, 3, 3], target = 6 
Output: 3 
Explanation: All the possible subsets are [1, 2, 3], [1, 2, 3] and [3, 3]

Input: arr[] = [1, 1, 1, 1], target = 1 
Output: 4 
Explanation: All the possible subsets are [1], [1], [1] and [1]
*/
// A Javascript program to count the number of subsets with a
// sum equal to a target using recursion

function countSubsets(i, currentSum, target, arr) {
    const n = arr.length;

    // Base case: If we've processed all elements in the array
    if (i === n) {
    
        // Return 1 if the current subset's sum 
        // equals the target, else return 0
        return currentSum === target ? 1 : 0;
    }

    // Case 1: Exclude the current element
    const exclude = countSubsets(i + 1, currentSum, target, arr);

    // Case 2: Include the current element
    let include = 0;

    // Only include the current element if adding it 
    // does not exceed the target sum
    
    if (arr[i] + currentSum <= target) {
        include = countSubsets(i + 1, currentSum + arr[i], target, arr);
    }

    // Return the total count of subsets
    return include + exclude;
}

function perfectSum(arr, target) {

    // Start the recursion with the first element
    // and a current sum of 0
    return countSubsets(0, 0, target, arr);
}

const arr = [1, 2, 3, 3];
const target = 6;
console.log(perfectSum(arr, target));


function subsetRecur(i, arr, res, subset) {
    
    // add subset at end of array
    if (i === arr.length) {
        res.push([...subset]);
        return;
    }
    
    // include the current value and 
    // recursively find all subsets
    subset.push(arr[i]);
    subsetRecur(i + 1, arr, res, subset);
    
    // exclude the current value and 
    // recursively find all subsets
    subset.pop();
    subsetRecur(i + 1, arr, res, subset);
}

function subsets(arr) {
    
    const subset = [];
    const res = [];
    
    // finding recursively
    subsetRecur(0, arr, res, subset);
    
    return res;
}
//Driver code
//const arr = [1, 2, 3];
const res = subsets(arr);

for (const subset of res) {
    console.log("[" + subset.join(", ") + "]");
}