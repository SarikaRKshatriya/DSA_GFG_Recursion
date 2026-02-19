 printnto1 = (n) => {
    for (let i = n; i >= 1; i--) {
        console.log(i);
    }       
}
printnto1(5); // Example usage
printnto1Recusrion = (n) => {
    if (n < 1) return;
    console.log(n);
    printnto1Recusrion(n - 1);
}       
