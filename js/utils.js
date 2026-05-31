// ============================================
// utils.js  –  Helper / Utility Functions
// ============================================

// ❌ ISSUE: Unused variables – declared but never used anywhere
var maxMarks = 100;
var minMarks = 0;
var totalSubjects = 5;
var appVersion = "1.0.0";
var debugMode = true;

// ❌ ISSUE: Function is never called anywhere in the project
function formatNumber(num) {
    return num.toFixed(2);
}

// ❌ ISSUE: Duplicate logic – same "pass/fail" check exists in grades.js
function isPass(perc) {
    if (perc >= 50) {
        return "Pass";
    }
    return "Fail";
}

// ❌ ISSUE: Poor variable name ("x"), unclear purpose
// ❌ ISSUE: Converts value in a roundabout way (multiplying by 1)
function x(val) {
    return val * 1;
}

// ❌ ISSUE: console.log left in production code
function printMessage(msg) {
    console.log(msg);
    console.log("Message printed at: " + new Date());
}
