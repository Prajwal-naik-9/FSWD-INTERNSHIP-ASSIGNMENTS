// Student Manager App

console.log("=================================");
console.log("        STUDENT MANAGER APP      ");
console.log("=================================");

// Updated student data
const students = [
    { name: "Prajwal", marks: 91 },
    { name: "Rohan", marks: 84 },
    { name: "Adhitya", marks: 76 },
    { name: "Sushan", marks: 88 },
    { name: "Kenneth", marks: 93 }
];

// Display student details
console.log("\nList of Students:");
console.log("---------------------------------");

students.forEach((student, index) => {
    console.log(`${index + 1}. Name: ${student.name}, Marks: ${student.marks}`);
});

// Function to calculate average marks
function calculateAverageMarks(studentArray) {
    let totalMarks = 0;

    for (let i = 0; i < studentArray.length; i++) {
        totalMarks += studentArray[i].marks;
    }

    return totalMarks / studentArray.length;
}

// Calculate and display average
const averageResult = calculateAverageMarks(students);

console.log("---------------------------------");
console.log(`Average Class Marks: ${averageResult.toFixed(2)}`);
console.log("=================================");