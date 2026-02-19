function fun(n) {
    if (n === 0)
        return;

    process.stdout.write((n % 2).toString());
    fun(Math.floor(n / 2));
}