// Student Information
let studentName = "Ateeqa";
let marks = 78;

console.log("===== STUDENT RESULT =====");
console.log("Student Name: " + studentName);
console.log("Marks: " + marks);

// Conditions
if (marks >= 90) {
    console.log("Grade: A+");
    console.log("Excellent Performance!");
}
else if (marks >= 80) {
    console.log("Grade: A");
    console.log("Very Good Performance!");
}
else if (marks >= 70) {
    console.log("Grade: B");
    console.log("Good Performance!");
}
else if (marks >= 60) {
    console.log("Grade: C");
    console.log("Average Performance!");
}
else if (marks >= 50) {
    console.log("Grade: D");
    console.log("Need Improvement!");
}
else {
    console.log("Grade: F");
    console.log("Sorry! You have Failed.");
}