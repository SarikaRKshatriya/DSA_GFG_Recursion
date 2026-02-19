// Print numbers from 1 to n using recursion
function print1ToN(n) {
    if (n < 1) {
        return;
    }
    print1ToN(n - 1);
    console.log(n);
}