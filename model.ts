/** Allowed lifecycle states for a task. */
export type TaskStatus = "todo" | "in-progress" | "done";

/** Data stored for one task. */
export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

/** Add a task with a unique numeric ID and the initial todo status. */
export function addTask(tasks: readonly Task[], title: string): Task[] {
  const normalizedTitle = title.trim();
  if (normalizedTitle.length === 0) return [...tasks];
  const nextId = tasks.reduce((maximum, task) => Math.max(maximum, task.id), 0) + 1;
  const newTask: Task = { id: nextId, title: normalizedTitle, status: "todo" };
  return [...tasks, newTask];
}

/** Change the status of one task without mutating the original array. */
export function updateTaskStatus(tasks: readonly Task[], taskId: number, status: TaskStatus): Task[] {
  return tasks.map((task) => task.id === taskId ? { ...task, status } : task);
}

/** Return tasks matching a status, or all tasks when status is "all". */
export function filterByStatus(tasks: readonly Task[], status: TaskStatus | "all"): Task[] {
  if (status === "all") return [...tasks];
  return tasks.filter((task) => task.status === status);
}

/** Additional typed operation: remove a task by its ID. */
export function removeTask(tasks: readonly Task[], taskId: number): Task[] {
  return tasks.filter((task) => task.id !== taskId);
}
