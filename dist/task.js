function isTaskPriority(value) {
    return value === "low" || value === "medium" || value === "high";
}
export class Task {
    constructor(data, id, createdAt = new Date()) {
        this.id = id ?? Task.nextId++;
        Task.nextId = Math.max(Task.nextId, this.id + 1);
        this.title = data.title.trim();
        this.description = data.description.trim();
        this.priority = data.priority;
        this.dueDate = data.dueDate;
        this.completed = false;
        this.createdAt = createdAt;
        this.updatedAt = createdAt;
    }
    toggleComplete() {
        this.completed = !this.completed;
        this.updatedAt = new Date();
    }
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            description: this.description,
            priority: this.priority,
            dueDate: this.dueDate,
            completed: this.completed,
            createdAt: this.createdAt.toISOString(),
            updatedAt: this.updatedAt.toISOString()
        };
    }
    static fromJSON(value) {
        if (typeof value !== "object" || value === null)
            return null;
        const data = value;
        if (typeof data.id !== "number" || !Number.isSafeInteger(data.id) || data.id < 1 ||
            typeof data.title !== "string" || data.title.trim() === "" ||
            typeof data.completed !== "boolean" || !isTaskPriority(data.priority)) {
            return null;
        }
        const task = new Task({
            title: data.title,
            description: typeof data.description === "string" ? data.description : "",
            priority: data.priority,
            dueDate: typeof data.dueDate === "string" ? data.dueDate : ""
        }, data.id, Task.parseDate(data.createdAt));
        task.completed = data.completed;
        task.updatedAt = Task.parseDate(data.updatedAt);
        return task;
    }
    static parseDate(value) {
        if (typeof value !== "string")
            return new Date();
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? new Date() : date;
    }
}
Task.nextId = 1;
