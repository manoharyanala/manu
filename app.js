import { addTask, filterByStatus, updateTaskStatus, } from "./model.js";
const titleInput = document.getElementById("title");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll("[data-filter]");
let tasks = [];
let activeFilter = "all";
const nextStatus = { todo: "in-progress", "in-progress": "done", done: "done" };
function statusLabel(status) {
    if (status === "in-progress")
        return "In progress";
    return status === "todo" ? "To do" : "Done";
}
function renderTasks() {
    taskList.replaceChildren();
    const visibleTasks = filterByStatus(tasks, activeFilter);
    visibleTasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = "task-item";
        const details = document.createElement("div");
        details.className = "task-details";
        const taskTitle = document.createElement("span");
        taskTitle.className = "task-title";
        taskTitle.textContent = task.title;
        const badge = document.createElement("span");
        badge.className = `status-badge status-${task.status}`;
        badge.textContent = statusLabel(task.status);
        details.append(taskTitle, badge);
        const advanceButton = document.createElement("button");
        advanceButton.type = "button";
        advanceButton.className = "advance-button";
        advanceButton.textContent = task.status === "done" ? "Completed" : "Advance";
        advanceButton.disabled = task.status === "done";
        advanceButton.setAttribute("aria-label", `Advance task: ${task.title}`);
        advanceButton.addEventListener("click", () => {
            tasks = updateTaskStatus(tasks, task.id, nextStatus[task.status]);
            renderTasks();
        });
        item.append(details, advanceButton);
        taskList.append(item);
    });
    taskCount.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
}
function addNewTask() {
    tasks = addTask(tasks, titleInput.value);
    titleInput.value = "";
    titleInput.focus();
    renderTasks();
}
addButton.addEventListener("click", addNewTask);
titleInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter")
        addNewTask();
});
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selected = button.dataset.filter;
        if (selected === "all" || selected === "todo" || selected === "in-progress" || selected === "done") {
            activeFilter = selected;
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton.dataset.filter === selected;
                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            renderTasks();
        }
    });
});
renderTasks();
//# sourceMappingURL=app.js.map
