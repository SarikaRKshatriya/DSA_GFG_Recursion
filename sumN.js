function recurSum(n) {
    
    // base case
    if (n == 0)
        return 0;
        
    // recursive case
    return n + recurSum(n - 1);
}

// Driver code
let n = 3;
console.log(recurSum(n));