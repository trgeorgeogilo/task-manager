import { Task } from "./task.js";
const STORAGE_KEY = "task-manager.tasks";
const STARTER_TASKS = [
    {
        id: 1,
        title: "Finish report",
        description: "Complete final summary and submit for review.",
        priority: "high",
        dueDate: "2026-11-20",
        completed: false,
        createdAt: "2026-11-19T09:00:00.000Z",
        updatedAt: "2026-11-19T09:00:00.000Z"
    },
    {
        id: 2,
        title: "Buy groceries",
        description: "Milk, eggs, fresh vegetables, and fruit.",
        priority: "medium",
        dueDate: "2026-11-22",
        completed: false,
        createdAt: "2026-11-19T09:00:00.000Z",
        updatedAt: "2026-11-19T09:00:00.000Z"
    },
    {
        id: 3,
        title: "Call the bank",
        description: "Inquire about account services and new card delivery.",
        priority: "low",
        dueDate: "2026-11-25",
        completed: false,
        createdAt: "2026-11-19T09:00:00.000Z",
        updatedAt: "2026-11-19T09:00:00.000Z"
    }
];
export class TaskManager {
    constructor() {
        this.tasks = this.loadFromStorage();
    }
    getTasks() {
        return [...this.tasks];
    }
    addTask(data) {
        const task = new Task(data);
        this.tasks.push(task);
        this.saveToStorage();
        return task;
    }
    toggleTask(id) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task)
            return;
        task.toggleComplete();
        this.saveToStorage();
    }
    deleteTask(id) {
        const remainingTasks = this.tasks.filter((task) => task.id !== id);
        if (remainingTasks.length === this.tasks.length)
            return;
        this.tasks = remainingTasks;
        this.saveToStorage();
    }
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored === null) {
                return STARTER_TASKS.map((data) => Task.fromJSON(data)).filter((task) => task !== null);
            }
            const parsed = JSON.parse(stored);
            if (!Array.isArray(parsed))
                throw new TypeError("Saved task data must be an array.");
            const tasks = parsed
                .map((data) => Task.fromJSON(data))
                .filter((task) => task !== null);
            if (tasks.length !== parsed.length)
                console.warn("Some invalid saved tasks were skipped.");
            return tasks;
        }
        catch (error) {
            console.warn("Could not load saved tasks; using starter tasks.", error);
            return STARTER_TASKS.map((data) => Task.fromJSON(data)).filter((task) => task !== null);
        }
    }
    saveToStorage() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
        }
        catch (error) {
            console.error("Could not save tasks to browser storage.", error);
        }
    }
}
