// ============================================
// calculator.js  –  Calculation Functions
// ============================================

// ❌ ISSUE: Unused variables
var version = "1.0";
var appName = "Student Calculator";

// ❌ ISSUE: Poor parameter names (a, b, c, d, e) – not descriptive
// ❌ ISSUE: console.log left in code
function calc(a, b, c, d, e) {
    var t = a + b + c + d + e;
    console.log("total is: " + t);
    return t;
}

// ❌ ISSUE: Duplicate logic – recalculates total instead of accepting it
// ❌ ISSUE: Hardcoded value 500 (magic number)
// ❌ ISSUE: console.log left in code
function calculatePercentage(marks1, marks2, marks3, marks4, marks5) {
    var total = marks1 + marks2 + marks3 + marks4 + marks5;
    var percentage = total / 500 * 100;
    console.log("percentage: " + percentage);
    return percentage;
}

// ❌ ISSUE: This function is defined but never called
// ❌ ISSUE: Hardcoded 5 – should use a variable or parameter
function calculateAverage(total) {
    var avg = total / 5;
    return avg;
}
