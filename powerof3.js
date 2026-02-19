//The function checks whether a given number n is a power of 3. It returns 1 if n is a power of 3, otherwise 0.
function fun(n) {
    if (n === 0 || n === 1)
        return n;

    if (n % 3 !== 0)
        return 0;

    return fun(n / 3);
}