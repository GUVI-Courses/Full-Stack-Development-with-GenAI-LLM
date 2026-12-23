// Testing and Refactoring - Task Management Application

const {
    countCompletedTasks,
    findTaskById,
    getTasksByPriority,
    generateFinalReport
} = require("./taskReports");

const tasks = [
    { id: 1, title: "Design UI", completed: false, priority: "high" },
    { id: 2, title: "Setup Database", completed: false, priority: "medium" },
    { id: 3, title: "Create Login", completed: true, priority: "high" },
    { id: 4, title: "Testing", completed: false, priority: "low" }
];

function assertEqual(actual, expected, testName) {
    if (actual === expected) {
        console.log(`PASS: ${testName}`);
    } else {
        console.log(
            `FAIL: ${testName} - expected ${expected}, got ${actual}`
        );
    }
}

// Test 1: Count Completed Tasks

assertEqual(
    countCompletedTasks(tasks),
    1,
    "countCompletedTasks returns correct count"
);

// Test 2: Find Task by ID

assertEqual(
    findTaskById(tasks, 3).title,
    "Create Login",
    "findTaskById returns correct task"
);

// Test 3: Find Missing Task

assertEqual(
    findTaskById(tasks, 99),
    undefined,
    "findTaskById returns undefined for missing ID"
);

// Test 4: Filter Tasks by Priority

assertEqual(
    getTasksByPriority(tasks, "high").length,
    2,
    "getTasksByPriority returns correct count"
);

// Test 5: Generate Final Report

const finalReport = generateFinalReport(tasks);

console.log("\nFinal Report:");
console.log(finalReport);

assertEqual(
    finalReport.totalTasks,
    4,
    "generateFinalReport returns correct total"
);

assertEqual(
    finalReport.completionRate,
    "25.0%",
    "generateFinalReport calculates correct completion rate"
);