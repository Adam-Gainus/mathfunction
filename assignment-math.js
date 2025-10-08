function calculateMath(radius) {
    return Math.PI * Math.pow(radius, 2);
}
console.log(calculateMath(5));

function passwordgenerator() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let passwordLength = 12;
    let password = "";
    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars.charAt(randomIndex);
    }
    return password;
}
console.log(passwordgenerator());

function taxCalculator(amount, taxRate) {
    return amount + (amount * taxRate);
}
console.log(taxCalculator(100, 5));