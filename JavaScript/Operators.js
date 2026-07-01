// Variables
let num1 = 20;
let num2 = 10;
let age = 18;
let isStudent = true;

// Arithmetic Operators
console.log("===== Arithmetic Operators =====");
console.log("Addition: " + (num1 + num2));
console.log("Subtraction: " + (num1 - num2));
console.log("Multiplication: " + (num1 * num2));
console.log("Division: " + (num1 / num2));
console.log("Modulus: " + (num1 % num2));

// Assignment Operator
console.log("\n===== Assignment Operator =====");
let value = 5;
value += 10;
console.log("After += 10: " + value);

// Comparison Operators
console.log("\n===== Comparison Operators =====");
console.log("num1 > num2: " + (num1 > num2));
console.log("num1 < num2: " + (num1 < num2));
console.log("num1 == num2: " + (num1 == num2));
console.log("num1 != num2: " + (num1 != num2));

// Logical Operators
console.log("\n===== Logical Operators =====");
console.log("age >= 18 && isStudent: " + (age >= 18 && isStudent));
console.log("age < 18 || isStudent: " + (age < 18 || isStudent));
console.log("!isStudent: " + (!isStudent));

// Increment and Decrement
console.log("\n===== Increment & Decrement =====");
let count = 5;
count++;
console.log("After Increment: " + count);

count--;
console.log("After Decrement: " + count);