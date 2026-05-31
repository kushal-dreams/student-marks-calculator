// ============================================
// grades.js  –  Grade Determination
// ============================================

// ❌ ISSUE: Long if-else chain with repeated console.log pattern
// ❌ ISSUE: console.log inside every branch
// ❌ ISSUE: Hardcoded grade thresholds (magic numbers)
function getGrade(percentage) {
    var grade = "";

    if (percentage >= 90) {
        grade = "A+";
        console.log("Grade is A+");
    } else if (percentage >= 80) {
        grade = "A";
        console.log("Grade is A");
    } else if (percentage >= 70) {
        grade = "B";
        console.log("Grade is B");
    } else if (percentage >= 60) {
        grade = "C";
        console.log("Grade is C");
    } else if (percentage >= 50) {
        grade = "D";
        console.log("Grade is D");
    } else {
        grade = "F";
        console.log("Grade is F");
    }

    return grade;
}

// ❌ ISSUE: Duplicate logic – same pass/fail check as checkPass() below
function getResult(percentage) {
    if (percentage >= 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}

// ❌ ISSUE: Duplicate of getResult() – does the exact same thing
// ❌ ISSUE: Unnecessary else after return
// ❌ ISSUE: Never called anywhere
function checkPass(percentage) {
    if (percentage >= 50) {
        return true;
    } else {
        return false;
    }
}

// ❌ ISSUE: Yet another duplicate – also exists in utils.js
function isPassingGrade(perc) {
    if (perc >= 50) {
        return "Yes";
    }
    return "No";
}
