// ============================================
// app.js  –  Main Application Logic
// ============================================

// ❌ ISSUE: Global variables – pollute global scope
var sub1, sub2, sub3, sub4, sub5;
var temp = 0;
var data = [];
var flag = false;

// ❌ ISSUE: Long function doing too many things (DOM read → calculate → DOM write)
// ❌ ISSUE: No input validation – empty fields become NaN
// ❌ ISSUE: Uses "var" everywhere instead of "let" / "const"
// ❌ ISSUE: Reads .value as string, converts with Number() but no error check
function showResults() {
    sub1 = document.getElementById("subject1").value;
    sub2 = document.getElementById("subject2").value;
    sub3 = document.getElementById("subject3").value;
    sub4 = document.getElementById("subject4").value;
    sub5 = document.getElementById("subject5").value;

    console.log("Subject 1: " + sub1);
    console.log("Subject 2: " + sub2);
    console.log("Subject 3: " + sub3);
    console.log("Subject 4: " + sub4);
    console.log("Subject 5: " + sub5);

    // ❌ ISSUE: No check for empty strings, negative values, or marks > 100
    var total = calc(Number(sub1), Number(sub2), Number(sub3), Number(sub4), Number(sub5));

    // ❌ ISSUE: Duplicate – percentage recalculates total internally
    var percentage = calculatePercentage(Number(sub1), Number(sub2), Number(sub3), Number(sub4), Number(sub5));

    var grade = getGrade(percentage);
    var result = getResult(percentage);

    // ❌ ISSUE: Uses innerHTML instead of textContent (minor security concern)
    document.getElementById("totalMarks").innerHTML = total;
    document.getElementById("percentage").innerHTML = percentage + "%";
    document.getElementById("grade").innerHTML = grade;
    document.getElementById("result").innerHTML = result;

    // Add colour classes based on grade
    var gradeEl = document.getElementById("grade");
    gradeEl.className = "result-value";
    if (grade == "A+" || grade == "A") {
        gradeEl.className = "result-value grade-a";
    } else if (grade == "B") {
        gradeEl.className = "result-value grade-b";
    } else if (grade == "C") {
        gradeEl.className = "result-value grade-c";
    } else if (grade == "D") {
        gradeEl.className = "result-value grade-d";
    } else {
        gradeEl.className = "result-value grade-f";
    }

    // Colour the result
    var resultEl = document.getElementById("result");
    resultEl.className = "result-value";
    if (result == "Pass") {
        resultEl.className = "result-value result-pass";
    } else {
        resultEl.className = "result-value result-fail";
    }

    // Show the results section
    document.getElementById("resultsSection").style.display = "block";

    console.log("Results displayed successfully");

    // ❌ ISSUE: "temp" and "data" are written to but never read
    temp = total;
    data.push(total);
    data.push(percentage);
    flag = true;

    // ---- Subject Analysis ----
    // ❌ ISSUE: Hardcoded subject names array (duplicates HTML labels)
    // ❌ ISSUE: Repeats Number() conversion already done above
    // ❌ ISSUE: Poor variable names (n1, n2, etc.)
    var n1 = Number(sub1);
    var n2 = Number(sub2);
    var n3 = Number(sub3);
    var n4 = Number(sub4);
    var n5 = Number(sub5);

    var subjectNames = ["Mathematics", "Science", "English", "History", "Computer Science"];
    var allMarks = [n1, n2, n3, n4, n5];

    // ❌ ISSUE: Manual loop to find max – could use Math.max(...allMarks)
    var highest = allMarks[0];
    var highestIndex = 0;
    for (var i = 0; i < allMarks.length; i++) {
        if (allMarks[i] > highest) {
            highest = allMarks[i];
            highestIndex = i;
        }
    }

    // ❌ ISSUE: Duplicate loop pattern – same logic copy-pasted for min
    var lowest = allMarks[0];
    var lowestIndex = 0;
    for (var j = 0; j < allMarks.length; j++) {
        if (allMarks[j] < lowest) {
            lowest = allMarks[j];
            lowestIndex = j;
        }
    }

    console.log("Best subject: " + subjectNames[highestIndex]);
    console.log("Weakest subject: " + subjectNames[lowestIndex]);

    document.getElementById("bestSubject").innerHTML = subjectNames[highestIndex];
    document.getElementById("bestMarks").innerHTML = highest + " / 100";
    document.getElementById("worstSubject").innerHTML = subjectNames[lowestIndex];
    document.getElementById("worstMarks").innerHTML = lowest + " / 100";

    // ❌ ISSUE: Hardcoded remark thresholds, duplicates grade logic
    var remarkText = "";
    if (percentage >= 90) {
        remarkText = "Outstanding performance! Keep it up! 🌟";
    } else if (percentage >= 70) {
        remarkText = "Great job! You're doing well. 👍";
    } else if (percentage >= 50) {
        remarkText = "You passed, but there's room for improvement. 📚";
    } else {
        remarkText = "You need to work harder. Don't give up! 💪";
    }
    document.getElementById("remark").innerHTML = remarkText;
}

// Reset form
function resetForm() {
    document.getElementById("subject1").value = "";
    document.getElementById("subject2").value = "";
    document.getElementById("subject3").value = "";
    document.getElementById("subject4").value = "";
    document.getElementById("subject5").value = "";

    document.getElementById("resultsSection").style.display = "none";

    console.log("Form has been reset");
}

// ❌ ISSUE: Uses == instead of === for comparison (loose equality)
// ❌ ISSUE: Unnecessary event listener – logs on every hover
document.getElementById("calculateBtn").addEventListener("click", showResults);
document.getElementById("resetBtn").addEventListener("click", resetForm);

document.getElementById("calculateBtn").addEventListener("mouseover", function() {
    console.log("button hovered");
});
