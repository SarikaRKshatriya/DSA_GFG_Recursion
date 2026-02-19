//On successive recursion F(11) will be decomposed into F(5) + F(6) -> F(2) + F(3) + F(3) -> F(1) + 2 * [F(1) + F(2)] -> 1 + 2 * [1 + F(1)] -> 1 + 2 * (1 + 1) -> 5. 
function f(n) {
    if (n <= 1)
        return 1;
    if (n % 2 === 0)
        return f(n / 2);
    return f(Math.floor(n / 2)) + f(Math.floor(n / 2) + 1);
}

console.log(f(11));