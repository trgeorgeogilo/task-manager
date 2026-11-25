import { TaskManager } from "./task-manager.js";
const manager = new TaskManager();
const MAX_TITLE_LENGTH = 120;
const MAX_DESCRIPTION_LENGTH = 300;
const formError = document.createElement("p");
formError.id = "form-error";
formError.className = "form-error";
formError.setAttribute("role", "alert");
formError.hidden = true;
function getRequiredElement(id) {
    const element = document.getElementById(id);
    if (!element)
        throw new Error(`Required page element #${id} was not found.`);
    return element;
}
function formatDueDate(value) {
    if (!value)
        return "";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
        ? `Due ${value}`
        : `Due ${new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" }).format(date)}`;
}
function createTaskElement(task) {
    const item = document.createElement("li");
    item.className = "task-item";
    item.dataset.id = String(task.id);
    if (task.completed)
        item.classList.add("completed");
    const left = document.createElement("div");
    left.className = "task-left";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", task.completed
        ? `Mark ${task.title} as not completed`
        : `Mark ${task.title} as completed`);
    checkbox.addEventListener("change", () => {
        manager.toggleTask(task.id);
        renderTasks();
    });
    const details = document.createElement("div");
    details.className = "task-details";
    const title = document.createElement("h3");
    title.className = "task-title";
    title.textContent = task.title;
    details.append(title);
    if (task.description) {
        const description = document.createElement("p");
        description.className = "task-description";
        description.textContent = task.description;
        details.append(description);
    }
    if (task.dueDate) {
        const dueDate = document.createElement("time");
        dueDate.className = "task-due";
        dueDate.dateTime = task.dueDate;
        dueDate.textContent = formatDueDate(task.dueDate);
        details.append(dueDate);
    }
    left.append(checkbox, details);
    const right = document.createElement("div");
    right.className = "task-right";
    const priority = document.createElement("span");
    priority.className = `task-priority priority-${task.priority}`;
    priority.textContent = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn-delete";
    deleteButton.title = "Delete task";
    deleteButton.setAttribute("aria-label", `Delete task ${task.title}`);
    deleteButton.textContent = "×";
    deleteButton.addEventListener("click", () => {
        manager.deleteTask(task.id);
        renderTasks();
    });
    right.append(priority, deleteButton);
    item.append(left, right);
    return item;
}
function renderTasks() {
    const list = getRequiredElement("task-list");
    const emptyMessage = getRequiredElement("empty-message");
    const tasks = manager.getTasks();
    list.replaceChildren(...tasks.map(createTaskElement));
    emptyMessage.hidden = tasks.length > 0;
}
function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement))
        return;
    const formData = new FormData(form);
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const selectedPriority = String(formData.get("priority") ?? "medium");
    const priority = selectedPriority === "low" || selectedPriority === "high"
        ? selectedPriority
        : "medium";
    const dueDate = String(formData.get("dueDate") ?? "");
    const validationError = !title
        ? "Task title is required."
        : title.length > MAX_TITLE_LENGTH
            ? `Task title must be ${MAX_TITLE_LENGTH} characters or fewer.`
            : description.length > MAX_DESCRIPTION_LENGTH
                ? `Description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer.`
                : "";
    if (validationError) {
        formError.textContent = validationError;
        formError.hidden = false;
        getRequiredElement("task-title").focus();
        return;
    }
    formError.textContent = "";
    formError.hidden = true;
    manager.addTask({ title, description, priority, dueDate });
    form.reset();
    getRequiredElement("task-title").focus();
    renderTasks();
}
function init() {
    const form = getRequiredElement("task-form");
    form.prepend(formError);
    form.addEventListener("submit", handleSubmit);
    form.addEventListener("input", () => {
        formError.textContent = "";
        formError.hidden = true;
    });
    renderTasks();
}
document.addEventListener("DOMContentLoaded", init);
