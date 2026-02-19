//given number n print its binaryRepresentation
// function printBinaryRepresentation(n) {
//     if (n === 0) {  
//         console.log("0");
//         return;
//     }
//     let binary = '';
//     while (n > 0) {
//         binary = (n % 2) + binary;
//         n = Math.floor(n / 2);
//     }
//     console.log(binary);    
// }

// Example usage:
// printBinaryRepresentation(10); // Output: 1010
// printBinaryRepresentation(0);  // Output: 0
// printBinaryRepresentation(255); // Output: 11111111

function printBinaryRepresentation1(n) {
    if (n === 0) { 
        return 0;
    }
     else
        return (n % 2 + 10 * printBinaryRepresentation1(Math.floor(n / 2)));  
}
console.log(printBinaryRepresentation1(255)); // Output: 1010