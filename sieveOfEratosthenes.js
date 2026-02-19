function sieveOfEratosthenesRecursive(num, primeNum = new Array(num + 1).fill(true), current = 2) {
    if (current * current > num) {
        return primeNum;
    }
    if (primeNum[current]) {
        for (let i = current * current; i <= num; i += current) {
            primeNum[i] = false;
        }
    }
    return sieveOfEratosthenesRecursive(num, primeNum, current + 1);
}

function isPrime(num) {
    if (num < 2) {
        return false;
    }

    const primes = sieveOfEratosthenesRecursive(num);
    return primes[num];
}

console.log(isPrime(97));  
console.log(isPrime(66));