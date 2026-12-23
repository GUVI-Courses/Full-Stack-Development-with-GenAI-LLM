// Data Layer - Task Storage and Management

const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "tasks.json");

const initialTasks = [
    { id: 1, title: "Design UI", completed: false, priority: "high" },
    { id: 2, title: "Setup Database", completed: false, priority: "medium" },
    { id: 3, title: "Create Login", completed: true, priority: "high" },
    { id: 4, title: "Testing", completed: false, priority: "low" }
];

async function loadTasks() {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        if (err.code !== "ENOENT") {
            throw err;
        }

        await saveTasks(initialTasks);
        return initialTasks;
    }
}

async function saveTasks(tasks) {
    await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

async function getTasks() {
    return await loadTasks();
}

async function addTask(id, title, priority = "medium") {
    const tasks = await loadTasks();

    const exists = tasks.find(task => task.id === id);

    if (exists) {
        console.log("Task already exists");
        return false;
    }

    tasks.push({
        id,
        title,
        completed: false,
        priority
    });

    await saveTasks(tasks);

    console.log("Task Added");
    return true;
}

async function completeTask(id) {
    const tasks = await loadTasks();

    const task = tasks.find(task => task.id === id);

    if (!task) {
        console.log("Task Not Found");
        return false;
    }

    task.completed = true;

    await saveTasks(tasks);

    console.log("Task Completed");
    return true;
}

async function searchTask(keyword) {
    const tasks = await loadTasks();

    return tasks.filter(task =>
        task.title.toLowerCase().includes(keyword.toLowerCase())
    );
}

async function removeTask(id) {
    const tasks = await loadTasks();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        console.log("Task Not Found");
        return false;
    }

    tasks.splice(index, 1);

    await saveTasks(tasks);

    console.log("Task Removed");
    return true;
}

module.exports = {
    getTasks,
    addTask,
    completeTask,
    searchTask,
    removeTask
};