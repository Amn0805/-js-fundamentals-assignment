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