export type TaskPriority = "low" | "medium" | "high";

/** The plain JSON representation saved by the browser. */
export interface TaskData {
  id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NewTaskData {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
}

function isTaskPriority(value: unknown): value is TaskPriority {
  return value === "low" || value === "medium" || value === "high";
}

export class Task {
  private static nextId = 1;

  public readonly id: number;
  public readonly createdAt: Date;
  public title: string;
  public description: string;
  public priority: TaskPriority;
  public dueDate: string;
  public completed: boolean;
  public updatedAt: Date;

  constructor(data: NewTaskData, id?: number, createdAt = new Date()) {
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

  public toggleComplete(): void {
    this.completed = !this.completed;
    this.updatedAt = new Date();
  }

  public toJSON(): TaskData {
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

  public static fromJSON(value: unknown): Task | null {
    if (typeof value !== "object" || value === null) return null;

    const data = value as Partial<TaskData>;
    if (
      typeof data.id !== "number" || !Number.isSafeInteger(data.id) || data.id < 1 ||
      typeof data.title !== "string" || data.title.trim() === "" ||
      typeof data.completed !== "boolean" || !isTaskPriority(data.priority)
    ) {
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

  private static parseDate(value: unknown): Date {
    if (typeof value !== "string") return new Date();
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? new Date() : date;
  }
}
