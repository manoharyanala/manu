/** Add a task with a unique numeric ID and the initial todo status. */
export function addTask(tasks, title) {
    const normalizedTitle = title.trim();
    if (normalizedTitle.length === 0)
        return [...tasks];
    const nextId = tasks.reduce((maximum, task) => Math.max(maximum, task.id), 0) + 1;
    const newTask = { id: nextId, title: normalizedTitle, status: "todo" };
    return [...tasks, newTask];
}
/** Change the status of one task without mutating the original array. */
export function updateTaskStatus(tasks, taskId, status) {
    return tasks.map((task) => task.id === taskId ? { ...task, status } : task);
}
/** Return tasks matching a status, or all tasks when status is "all". */
export function filterByStatus(tasks, status) {
    if (status === "all")
        return [...tasks];
    return tasks.filter((task) => task.status === status);
}
/** Additional typed operation: remove a task by its ID. */
export function removeTask(tasks, taskId) {
    return tasks.filter((task) => task.id !== taskId);
}
//# sourceMappingURL=model.js.map
