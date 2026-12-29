# TypeTasks – Typed Task Manager

A task manager project built with plain HTML, CSS, and TypeScript. This repository contains the typed task model for the TypeTasks Part 2 assignment.

## Typed model

model.ts defines:
- Task interface with id, title, and status.
- TaskStatus union: "todo" | "in-progress" | "done".
- addTask to add a task with its initial Todo status.
- updateTaskStatus to change a task's status.
- filterByStatus to return tasks for a selected status or all tasks.
- removeTask as an additional typed operation.

All operations accept readonly task arrays and return new arrays rather than mutating the input.

## TypeScript configuration and build

The project uses strict TypeScript checking, NodeNext module resolution, ESNext output, declaration files, and source maps.

Install the compiler and run the build:

```bash
npm install
npm run build
```

The build command runs tsc --pretty false. It compiles model.ts into model.js, with declaration and source-map outputs.

## Repository

https://github.com/manoharyanala/manu

## Assignment branch

part-2-ui-ship

## Live demo

Not deployed yet.

## Author

Manohar

---

**Assignment:** TypeTasks – Part 2 of 2 (UI and Deployment)
