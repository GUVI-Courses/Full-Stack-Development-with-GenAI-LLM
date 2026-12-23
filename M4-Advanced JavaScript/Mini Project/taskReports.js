// Advanced Array and Object Operations - Task Reports

function generatePriorityReport(taskList) {
    return taskList.map(({ id, title, priority }) => {
        return `[#${id}] ${title} — Priority: ${priority.toUpperCase()}`;
    });
}

function groupByPriority(taskList) {
    return taskList.reduce((groups, task) => {
        const key = task.priority;

        if (!groups[key]) {
            groups[key] = [];
        }

        groups[key].push(task.title);

        return groups;
    }, {});
}

function buildTaskIndex(taskList) {
    const taskMap = new Map();

    taskList.forEach(task => {
        taskMap.set(task.id, task);
    });

    return taskMap;
}

function countCompletedTasks(taskList) {
    return taskList.filter(task => task.completed).length;
}

function findTaskById(taskList, id) {
    return taskList.find(task => task.id === id);
}

function getTasksByPriority(taskList, priority) {
    return taskList.filter(
        task => task.priority.toLowerCase() === priority.toLowerCase()
    );
}

function generateFinalReport(taskList) {
    const total = taskList.length;
    const completed = countCompletedTasks(taskList);
    const pending = total - completed;

    const completionRate = total === 0
        ? "0.0"
        : ((completed / total) * 100).toFixed(1);

    return {
        totalTasks: total,
        completedTasks: completed,
        pendingTasks: pending,
        completionRate: `${completionRate}%`
    };
}

module.exports = {
    generatePriorityReport,
    groupByPriority,
    buildTaskIndex,
    countCompletedTasks,
    findTaskById,
    getTasksByPriority,
    generateFinalReport
};