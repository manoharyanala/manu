/** Allowed lifecycle states for a task. */
export type TaskStatus = "todo" | "in-progress" | "done";
/** Data stored for one task. */
export interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}
/** Add a task with a unique numeric ID and the initial todo status. */
export declare function addTask(tasks: readonly Task[], title: string): Task[];
/** Change the status of one task without mutating the original array. */
export declare function updateTaskStatus(tasks: readonly Task[], taskId: number, status: TaskStatus): Task[];
/** Return tasks matching a status, or all tasks when status is "all". */
export declare function filterByStatus(tasks: readonly Task[], status: TaskStatus | "all"): Task[];
/** Additional typed operation: remove a task by its ID. */
export declare function removeTask(tasks: readonly Task[], taskId: number): Task[];
//# sourceMappingURL=model.d.ts.map
