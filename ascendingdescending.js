function print(n) {
    if (n > 4000)
        return;
    process.stdout.write(n + ' ');
    print(2 * n);
    process.stdout.write(n + ' ');
}

print(1000);