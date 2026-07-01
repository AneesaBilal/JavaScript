// JavaScript Logical Operators Example

let marks = 85;
let attendance = 80;

console.log("Marks:", marks);
console.log("Attendance:", attendance);

if (marks >= 50 && attendance >= 75) {
    console.log("Result: Eligible for Final Exam");
} else {
    console.log("Result: Not Eligible for Final Exam");
}

if (marks >= 90 || attendance >= 90) {
    console.log("Bonus Certificate Awarded");
} else {
    console.log("No Bonus Certificate");
}

let isAbsent = false;
console.log("Student Absent:", isAbsent);
console.log("Student Present:", !isAbsent);