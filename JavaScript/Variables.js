// Using var
var university = "COMSATS University";

// Using let
let studentName = "Ateeqa";
let rollNo = 101;
let english = 85;
let math = 90;
let science = 88;

// Using const
const totalSubjects = 3;

// Calculations
let totalMarks = english + math + science;
let average = totalMarks / totalSubjects;

// Displaying Information
console.log("========== STUDENT REPORT ==========");
console.log("University :", university);
console.log("Student Name :", studentName);
console.log("Roll Number :", rollNo);

console.log("\nMarks");
console.log("English :", english);
console.log("Math :", math);
console.log("Science :", science);

console.log("\nResult");
console.log("Total Marks :", totalMarks);
console.log("Average :", average.toFixed(2));