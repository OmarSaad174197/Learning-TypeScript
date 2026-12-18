"use strict";
function factorial(num) {
    if (num < 0) {
        throw new Error("Factorial is not defined for negative numbers.");
    }
    if (num === 0) {
        return 1;
    }
    return num * factorial(num - 1);
}
console.log(`The Result is ${factorial(9)}`);
