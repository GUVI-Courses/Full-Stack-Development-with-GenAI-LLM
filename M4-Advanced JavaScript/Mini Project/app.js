// Task Management Application - Main Entry Point

const taskManager = require("./taskManager");

const notes = require("./notes");

const settings = require("./settings");

async function runApplication() {
    try {
        console.log("=================================");
        console.log("TASK MANAGEMENT APPLICATION");
        console.log("=================================");

        // View Initial Tasks

        await taskManager.viewTasks();

        // Add a New Task

        await taskManager.addTask(5, "Deploy", "high");

        // Complete a Task

        await taskManager.completeTask(2);

        // Search for a Task

        const searchResults = await taskManager.searchTask("Design");

        console.log("\nSearch Results:");
        console.log(searchResults);

        // Remove a Task

        await taskManager.removeTask(1);

        // View Pending and Completed Tasks

        await taskManager.viewPendingTasks();

        await taskManager.viewCompletedTasks();

        // Display Task Summary

        await taskManager.taskSummary();

        // Display Advanced Task Reports

        await taskManager.showPriorityReport();

        await taskManager.showGroupedTasks();

        await taskManager.showTaskIndex();

        // Generate Final Report

        await taskManager.showFinalReport();

        // Notes Management

        console.log("\n=================================");
        console.log("NOTES MANAGEMENT");
        console.log("=================================");

        await notes.addNote("Buy groceries");
        await notes.addNote("Call the bank");

        const currentNotes = await notes.loadNotes();

        if (currentNotes.length > 0) {
            await notes.deleteNote(currentNotes[0].id);
        }

        await notes.showNotes();

        // Settings Management

        console.log("\n=================================");
        console.log("APPLICATION SETTINGS");
        console.log("=================================");

        await settings.updateSettings("theme", "dark");

        await settings.showSettings();

        console.log("\nApplication Completed Successfully");

    } catch (err) {
        console.error("Application Error:", err.message);
    }
}

runApplication();