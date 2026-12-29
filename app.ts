import {
  addTask,
  filterByStatus,
  updateTaskStatus,
  type Task,
  type TaskStatus,
} from "./model.js";

const titleInput = document.getElementById("title") as HTMLInputElement;
const addButton = document.getElementById("add-task") as HTMLButtonElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;
const taskCount = document.getElementById("task-count") as HTMLSpanElement;
const filterButtons = document.querySelectorAll<HTMLButtonElement>("[data-filter]");

let tasks: Task[] = [];
let activeFilter: TaskStatus | "all" = "all";
const nextStatus: Record<TaskStatus, TaskStatus> = {
  todo: "in-progress",
  "in-progress": "done",
  done: "done",
};

function statusLabel(status: TaskStatus): string {
  if (status === "in-progress") return "In progress";
  return status === "todo" ? "To do" : "Done";
}

function renderTasks(): void {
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

function addNewTask(): void {
  tasks = addTask(tasks, titleInput.value);
  titleInput.value = "";
  titleInput.focus();
  renderTasks();
}

addButton.addEventListener("click", addNewTask);
titleInput.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Enter") addNewTask();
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
