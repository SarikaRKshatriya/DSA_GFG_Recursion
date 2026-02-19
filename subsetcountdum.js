/*
Given an array arr[] of non-negative integers and a value sum, the task is to check if there is a subset of the given array whose sum is equal to the given sum. 

Examples: 

Input: arr[] = [3, 34, 4, 12, 5, 2], sum = 9
Output: True
Explanation: There is a subset (4, 5) with sum 9.

Input: arr[] = [3, 34, 4, 12, 5, 2], sum = 30
Output: False
Explanation: There is no subset that add up to 30.
*/
// Javascript implementation for subset sum
// problem using recursion
function isSubsetSumRec(arr, n, sum) {

    // Base Cases
    if (sum === 0) return true;
    if (n === 0) return false;    

    // If the last element is greater than
    // the sum, ignore it
    if (arr[n - 1] > sum) {
        return isSubsetSumRec(arr, n - 1, sum);
    }

    // Check if sum can be obtained by including
    // or excluding the last element
    return isSubsetSumRec(arr, n - 1, sum) || 
           isSubsetSumRec(arr, n - 1, sum - arr[n - 1]);
}

function isSubsetSum(arr, sum) {
    return isSubsetSumRec(arr, arr.length, sum);
}

// Driver code 
const arr = [3, 34, 4, 12, 5, 2];
const sum = 9;

if (isSubsetSum(arr, sum)) {
    console.log("True");
} else {
    console.log("False");
}