// Application Logic Layer - Task Manager

const {
    getTasks,
    addTask,
    completeTask,
    searchTask,
    removeTask
} = require("./taskData");

const {
    generatePriorityReport,
    groupByPriority,
    buildTaskIndex,
    generateFinalReport
} = require("./taskReports");

async function viewTasks() {
    const tasks = await getTasks();

    console.log("\nAll Tasks:");

    tasks.forEach(task => console.log(task));
}

async function viewPendingTasks() {
    const tasks = await getTasks();

    const pending = tasks.filter(task => !task.completed);

    console.log("\nPending Tasks:");

    pending.forEach(task => console.log(task));
}

async function viewCompletedTasks() {
    const tasks = await getTasks();

    const completed = tasks.filter(task => task.completed);

    console.log("\nCompleted Tasks:");

    completed.forEach(task => console.log(task));
}

async function taskSummary() {
    const tasks = await getTasks();

    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.filter(task => !task.completed).length;

    console.log("\nTask Summary:");
    console.log("Completed Tasks: ", completed);
    console.log("Pending Tasks: ", pending);
    console.log("Total Tasks: ", tasks.length);
}

async function showPriorityReport() {
    const tasks = await getTasks();

    const report = generatePriorityReport(tasks);

    console.log("\nPriority Report:");

    report.forEach(line => console.log(line));
}

async function showGroupedTasks() {
    const tasks = await getTasks();

    const grouped = groupByPriority(tasks);

    console.log("\nTasks Grouped by Priority:");
    console.log(grouped);
}

async function showTaskIndex() {
    const tasks = await getTasks();

    const taskIndex = buildTaskIndex(tasks);

    console.log("\nTask Lookup:");
    console.log("Task #3:", taskIndex.get(3));
    console.log("Task #10:", taskIndex.get(10));
    console.log("Total Indexed Tasks:", taskIndex.size);

    for (const [id, task] of taskIndex) {
        console.log(`ID ${id} -> ${task.title}`);
    }
}

async function showFinalReport() {
    const tasks = await getTasks();

    const finalReport = generateFinalReport(tasks);

    console.log("\nFinal Application Report:");
    console.log(finalReport);
}

module.exports = {
    viewTasks,
    viewPendingTasks,
    viewCompletedTasks,
    taskSummary,
    showPriorityReport,
    showGroupedTasks,
    showTaskIndex,
    showFinalReport,
    addTask,
    completeTask,
    searchTask,
    removeTask
};