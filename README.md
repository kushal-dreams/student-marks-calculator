# 📊 Student Marks Calculator

> A deliberately imperfect JavaScript project designed for learning **code review** and **static analysis** tools.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 🎯 What This Project Is

A simple website where a student enters marks for 5 subjects and the app calculates:

- **Total Marks** (out of 500)
- **Percentage**
- **Grade** (A+ to F)
- **Pass / Fail** result

**This project is intentionally written with common beginner mistakes** so that static analysis tools can detect and report them — helping you learn what these tools look for.

---

## 📁 Folder Structure

```
student-marks-calculator/
├── index.html            ← Main webpage
├── css/
│   └── style.css         ← All styling
├── js/
│   ├── utils.js          ← Helper / utility functions
│   ├── calculator.js     ← Total & percentage calculations
│   ├── grades.js         ← Grade & pass/fail logic
│   └── app.js            ← DOM handling & event listeners
└── README.md             ← You are here
```

---

## 🚀 How to Run

1. Clone or download this repository.
2. Open `index.html` in any web browser.
3. Enter marks (0–100) for each subject and click **Calculate Results**.

No server, no install, no build step needed.

---

## 🐛 Intentional Code Issues (24 total)

The table below lists every deliberate problem, which file it's in, and which tools are most likely to flag it.

### Legend

| Tool | What It Does |
|------|-------------|
| **CodeRabbit** | AI-powered code review on pull requests |
| **SonarQube / SonarCloud** | Static analysis for bugs, smells, & security |
| **Snyk** | Security & dependency scanning |
| **Codacy** | Automated code quality & pattern checks |
| **DeepSource** | Static analysis with autofix suggestions |

---

### Issue Catalogue

| # | Issue | File(s) | Category | Detected By |
|---|-------|---------|----------|-------------|
| 1 | **Unused variables** (`maxMarks`, `minMarks`, `totalSubjects`, `appVersion`, `debugMode`) | `utils.js` | Dead Code | SonarQube ✅ Codacy ✅ DeepSource ✅ CodeRabbit ✅ |
| 2 | **Unused variables** (`version`, `appName`) | `calculator.js` | Dead Code | SonarQube ✅ Codacy ✅ DeepSource ✅ CodeRabbit ✅ |
| 3 | **Unused global variables** (`temp`, `data`, `flag` are written but never read) | `app.js` | Dead Code | SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 4 | **Dead function** – `formatNumber()` is never called | `utils.js` | Dead Code | SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 5 | **Dead function** – `calculateAverage()` is never called | `calculator.js` | Dead Code | SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 6 | **Dead function** – `checkPass()` is never called | `grades.js` | Dead Code | SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 7 | **Dead function** – `isPassingGrade()` is never called | `grades.js` | Dead Code | SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 8 | **Duplicate logic** – pass/fail check duplicated across `getResult()`, `checkPass()`, `isPassingGrade()` (grades.js) and `isPass()` (utils.js) | `grades.js`, `utils.js` | Code Duplication | SonarQube ✅ Codacy ✅ DeepSource ✅ CodeRabbit ✅ |
| 9 | **Duplicate calculation** – `calculatePercentage()` recalculates total internally instead of reusing `calc()` result | `calculator.js` | Code Duplication | CodeRabbit ✅ SonarQube ✅ |
| 10 | **Console.log statements** left in production code (13+ instances) | All JS files | Code Smell | SonarQube ✅ Codacy ✅ DeepSource ✅ CodeRabbit ✅ |
| 11 | **Poor variable/parameter names** – `a, b, c, d, e`, `t`, `x`, `temp`, `flag`, `data` | `calculator.js`, `utils.js`, `app.js` | Maintainability | CodeRabbit ✅ SonarQube ✅ Codacy ✅ |
| 12 | **Long function** – `showResults()` handles input reading, calculation, DOM updates, and styling (~60 lines) | `app.js` | Complexity | SonarQube ✅ Codacy ✅ DeepSource ✅ CodeRabbit ✅ |
| 13 | **No input validation** – empty fields silently produce `NaN` | `app.js` | Bug | CodeRabbit ✅ SonarQube ✅ DeepSource ✅ |
| 14 | **No range validation** – accepts negative numbers and marks > 100 | `app.js` | Bug | CodeRabbit ✅ |
| 15 | **Hardcoded magic numbers** – `500`, `5`, `90`, `80`, `70`, `60`, `50` used directly | `calculator.js`, `grades.js` | Maintainability | SonarQube ✅ Codacy ✅ DeepSource ✅ CodeRabbit ✅ |
| 16 | **`var` used everywhere** instead of `let` / `const` | All JS files | Modernization | SonarQube ✅ Codacy ✅ DeepSource ✅ |
| 17 | **Global variable pollution** – `sub1`–`sub5`, `temp`, `data`, `flag` on window scope | `app.js` | Code Smell | SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 18 | **`innerHTML` used instead of `textContent`** (potential XSS vector) | `app.js` | Security | Snyk ✅ SonarQube ✅ DeepSource ✅ CodeRabbit ✅ |
| 19 | **`==` used instead of `===`** (loose equality) | `app.js` | Bug Risk | SonarQube ✅ Codacy ✅ DeepSource ✅ |
| 20 | **`<input type="text">` for numeric data** – should be `type="number"` | `index.html` | Accessibility / UX | CodeRabbit ✅ |
| 21 | **Unnecessary `else` after `return`** in `checkPass()` | `grades.js` | Code Smell | SonarQube ✅ Codacy ✅ DeepSource ✅ |
| 22 | **Unnecessary mouseover event listener** – only logs to console | `app.js` | Dead Code / Smell | CodeRabbit ✅ DeepSource ✅ |
| 23 | **Roundabout type conversion** – `val * 1` instead of `Number(val)` or `parseInt()` | `utils.js` | Code Smell | CodeRabbit ✅ Codacy ✅ |
| 24 | **Repetitive DOM access** – `getElementById` called individually for each of 5 subjects instead of looping | `app.js` | Maintainability | CodeRabbit ✅ SonarQube ✅ |

---

## ✅ Suggested Fixes

Below is a brief fix for each issue. Use these after the tools have reported the problems.

| # | Fix |
|---|-----|
| 1–3 | Delete variables that are never read. If needed later, redeclare them. |
| 4–7 | Remove dead functions, or integrate them into the main flow if useful. |
| 8 | Keep **one** `isPass(percentage)` function and import/call it everywhere. |
| 9 | Have `calculatePercentage()` accept a `total` parameter instead of 5 separate marks. |
| 10 | Remove all `console.log` statements, or wrap them with `if (DEBUG)` for development. |
| 11 | Rename: `a→mathMarks`, `t→totalMarks`, `x→convertToNumber`, `temp→lastTotal`, `data→history`. |
| 12 | Split `showResults()` into `readInputs()`, `validateInputs()`, `calculate()`, and `displayResults()`. |
| 13 | Add: `if (sub1 === "" \|\| isNaN(sub1)) { alert("Please enter valid marks"); return; }` |
| 14 | Add: `if (num < 0 \|\| num > 100) { alert("Marks must be 0–100"); return; }` |
| 15 | Create constants: `const MAX_MARKS_PER_SUBJECT = 100;` and `const TOTAL_SUBJECTS = 5;` |
| 16 | Replace `var` with `const` (values that don't change) or `let` (values that do). |
| 17 | Move variables inside functions, or wrap the app in an IIFE: `(function() { ... })();` |
| 18 | Use `element.textContent = value;` instead of `element.innerHTML = value;` |
| 19 | Replace `==` with `===` everywhere. |
| 20 | Change `<input type="text">` to `<input type="number" min="0" max="100">`. |
| 21 | Remove `else` block: just `return percentage >= 50;` |
| 22 | Delete the `mouseover` event listener entirely. |
| 23 | Replace `val * 1` with `Number(val)` or `parseInt(val, 10)`. |
| 24 | Use a loop: `var subjects = ["subject1", "subject2", ...]; subjects.forEach(...)` |

---

## 🔧 Recommended Tools to Try

### 1. CodeRabbit
- **What**: AI code reviewer that comments on pull requests.
- **How**: Push this repo to GitHub → Open a PR → Install CodeRabbit GitHub App.
- **Expects**: It will comment on poor naming, duplication, missing validation, and dead code.

### 2. SonarQube / SonarCloud
- **What**: Industry-standard static analysis for bugs, smells, and security hotspots.
- **How**: Connect your GitHub repo to [sonarcloud.io](https://sonarcloud.io) (free for public repos).
- **Expects**: Will flag unused variables, `console.log`, `var` usage, cognitive complexity, `==` vs `===`.

### 3. Snyk
- **What**: Primarily security scanning. Also checks for vulnerable coding patterns.
- **How**: Install from [snyk.io](https://snyk.io) or the GitHub marketplace.
- **Expects**: Will flag `innerHTML` usage as a potential XSS vector.

### 4. Codacy
- **What**: Automated code quality with pattern-based checks.
- **How**: Connect your repo at [codacy.com](https://www.codacy.com) (free for open-source).
- **Expects**: Will flag unused variables, duplication, magic numbers, complexity.

### 5. DeepSource
- **What**: Static analysis with auto-fix capabilities.
- **How**: Connect your repo at [deepsource.com](https://deepsource.com) (free for open-source).
- **Expects**: Will flag dead code, `var` usage, code duplication, complexity, `innerHTML`.

---

## 📚 Learning Path

1. **Read the code** – Spend 15 minutes understanding what each file does.
2. **Run the app** – Open `index.html` and try different inputs (empty, negative, >100).
3. **Push to GitHub** – Create a public repository and push this code.
4. **Connect tools** – Set up at least 2 tools from the list above.
5. **Read the reports** – Compare tool findings against the issue table in this README.
6. **Fix the issues** – Create a new branch, fix problems one by one, and open a PR.
7. **Re-scan** – See your issue count drop as you apply fixes.

---

## 📝 License

This project is for educational purposes. Feel free to use, modify, and share.
