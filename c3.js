// C3 Student Grade Management System — Report Generator

//  Background:
// You are building a grade management system for this bootcamp. You receive a list of student objects and need to generate a complete report. This problem intentionally combines every concept from the assignment.

// Given this data (do NOT modify):
const students = [
 { name: 'Asad', scores: [85, 90, 78, 92], present: true },
 { name: 'Sara', scores: [70, 65, '80', 75], present: true },
 { name: 'Ali', scores: [55, 60, 50, null], present: false },
 { name: 'Fatima',scores: [95, 98, 100, 92], present: true },
 { name: 'Umar', scores: [], present: true },
];
// Build the following functions:
// 1. getAverage(scores)
// - scores may contain strings (coerce them) or nulls (skip them)
// - if no valid scores, return 0
// - return average rounded to 1 decimal place
// 2. getGrade(average)
// 90-100 → 'A+' 80-89 → 'A' 70-79 → 'B'
// 60-69 → 'C' 50-59 → 'D' below 50 → 'F'
// 3. generateReport(students)
// - Returns a NEW array of report objects (do NOT mutate students)
// - Each report object: { name, average, grade, status, passed }
// - status: 'present' or 'absent'
// - passed: true if average >= 60 AND present is true, else false
// 4. getSummary(report)
// - Returns { total, passed, failed, topStudent: name, classAverage }
// - topStudent = name of student with highest average
// - classAverage = average of all student averages, rounded to 1 decimal


// GetAverage(scores) -  scores may contain strings (coerce them) or nulls (skip them)
// - if no valid scores, return 0
// - return average rounded to 1 decimal place

function getAverage(scores){
    let total = 0;
    let count = 0;


    for ( const score of scores){
    if(score === null){        //skip null values 
        continue
    }
    const num =Number(score);

    if(isNaN(num)){
        continue;
    }
    total +=num;
    count++ 
}
 if (count === 0){
    return 0;
 }
return Number((total/count).toFixed(1));
}

// 2. getGrade(average) - convert average into grades

function getGrade(average){
    if(average >= 90) return "A+";
    if(average >= 80) return "A";
    if(average >= 70) return "B";
    if(average >= 60) return "C";
    if(average >= 50) return "D";
return "F";
}

// 3.generateReport(students) - 
// // - Returns a NEW array of report objects (do NOT mutate students)
// - Each report object: { name, average, grade, status, passed }
// - status: 'present' or 'absent'
// - passed: true if average >= 60 AND present is true, else false


function generateReport(students){

    return students.map(student =>{
        const average = getAverage(student.scores);
        return {
            name : student.name,
            average : average,
            grade : getGrade(average),
            status : student.present
            ? "present" : "absent",
            passed : average >= 60 && student.present
        };
    });
}

// 4. getSummary(report)
// - Returns { total, passed, failed, topStudent: name, classAverage }
// - topStudent = name of student with highest average
// - classAverage = average of all student averages, rounded to 1 decimal

function getSummary(report){

    const total = report.length;

    const passed = report.filter(
        student => student.passed
    ).length;

    const failed = total - passed;

    // find top student

    let topStudent = report[0].name;

    let highestAverage = report[0].average;

    for(const student of report){
        if(student.average > highestAverage){
            highestAverage = student.average;
            topStudent = student.name;
        }
    }
   
//calculate class average

let  totalAverage = 0;
for(const student of report){
    totalAverage += student.average;
}
const classAverage = Number( (totalAverage / total) .toFixed(1) ); 
return  { 
    total,
    passed,
    failed, 
    topStudent, 
    classAverage };
}

//Testing

// Generate Report
const report = generateReport(students);

// Display Report
console.log("===== REPORT =====");
console.log(report);

// Display Summary
console.log("\n===== SUMMARY =====");
console.log(getSummary(report));

//prrof original array is unchanged

console.log(students);