// Helper recursive function
function isPalindromeRec(s, left, right) {
        
    // Base case
    if (left >= right)
        return true;
        
    // If mismatch found
    if (s[left] !== s[right])
        return false;
        
    // Recursive call with narrowed range
    return isPalindromeRec(s, left + 1, right - 1);
}
    
function isPalindrome(s) {
    return isPalindromeRec(s, 0, s.length - 1);
}

// Driver Code
let s = "abba";

if (isPalindrome(s))
    console.log("true");
else
    console.log("false");