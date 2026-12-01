# Task Manager

A beginner-friendly personal task manager built as the practical project of a five-day **Introduction to Web Development**. The application is developed step by step, starting with a semantic HTML foundation on Day 1 and growing into a styled, interactive, and finally TypeScript-typed application by Day 5.

> **Current status:** Day 5 — TypeScript project complete. Strictly typed task models and DOM logic compile from `frontend/src/` into browser-ready ES modules in `frontend/dist/`. Tasks continue to persist in Local Storage across page reloads.

> **Series 2 structure:** The browser project lives in `frontend/`. Server-side work lives in
> `backend/`, with separate folders for PHP (`backend/php/`), Node.js (`backend/nodejs/`)
> and Python (`backend/python/`).

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Concept](#project-concept)
- [Learning Objectives](#learning-objectives)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How to Run the Project](#how-to-run-the-project)
- [How to Use the Application](#how-to-use-the-application)
- [Progressive Development Roadmap](#progressive-development-roadmap)
- [Learning Outcomes](#learning-outcomes)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

**Task Manager** is a small web application for planning work. Users can capture a task by entering a title, an optional description, a priority level, and a due date, then review their tasks in a single list.

The project exists to make web development concepts concrete. Instead of isolated exercises, each day adds a layer to the same application:

- **Day 1** establishes the page structure with semantic HTML.
- **Day 2** turns that structure into a designed, responsive interface with CSS.
- **Day 3** makes the interface interactive with JavaScript and the DOM.
- **Day 4** adds data handling with arrays, objects, JSON, storage, and object-oriented patterns.
- **Day 5** introduces TypeScript and applies typing to the existing code.

The goal is not only a working task manager, but a visible record of how a real frontend project is assembled one concern at a time.

## Project Concept

The concept below was presented on **Day 1** of the training and defines the visual and functional direction of the project.

![Task Manager Project Concept](frontend/assets/images/concept.png)

The concept illustrates the intended end state: a header and description, an **Add Task** form with title, description, priority, and due date, an **Add Task** button, a task list with priority badges, and a footer.

> **Note:** The screenshot represents the project vision, not the current implementation. At the Day 1 stage, the repository contains only the HTML structure. Styling, task cards, badges, and interactive behaviour are introduced on later days.

## Learning Objectives

By building this project, learners practise:

- Structuring a page with semantic HTML5 elements such as `header`, `main`, `section`, `form`, and `footer`.
- Building accessible forms with labels, input types, and built-in validation.
- Styling an interface with CSS, including layout, spacing, colour, and typography.
- Creating responsive layouts with Flexbox and CSS custom properties.
- Selecting and manipulating DOM elements with JavaScript.
- Handling user events such as form submission and button clicks.
- Modelling data with arrays and objects, and serialising it with JSON.
- Persisting data in the browser with Web Storage.
- Organising code with object-oriented programming principles.
- Applying TypeScript types to functions, data models, and DOM interactions.
- Reading, extending, and documenting an existing codebase.

## Technologies Used

The project uses the following technologies and tools.

| Technology | Role in the project | Status |
| --- | --- | --- |
| HTML5 | Page structure, semantic sections, and the task form | Implemented |
| CSS3 | Visual design, design tokens, Flexbox/Grid layout, badges, responsive design | Implemented (`frontend/css/styles.css`) |
| TypeScript | Typed task models, task manager, and DOM interactions | Implemented (`frontend/src/`) |
| JSON / Web Storage | Saving tasks between page reloads | Implemented (Local Storage) |
| TypeScript compiler | Build TypeScript into browser JavaScript | Implemented (`frontend/tsconfig.json`) |

TypeScript is the only development dependency. There is no runtime framework or application bundler.

The document links to `frontend/css/styles.css` and loads the compiled entry point at `frontend/dist/main.js` as an ES module.

## Features

### Implemented (Days 1–5)

- **Structure & Forms (Day 1):**
  - Semantic HTML5 layout with `header`, `main`, `section`, and `footer`.
  - Accessible form with linked labels, placeholder hints, and required attributes.
  - Priority selector dropdown (Low, Medium, High).
  - Date picker for due dates.
  - Empty-state placeholder element.
- **Design & Layout (Day 2):**
  - Design system with CSS custom properties (`:root`) for colors, fonts, spacing, radii, and shadows.
  - Two-column card layout on desktop matching `frontend/assets/images/concept.png`.
  - Sticky footer and responsive grid adapting cleanly to mobile screens (`@media (max-width: 768px)` and `480px`).
  - Card-based UI for form and task list with subtle borders and elevation.
  - Focus indicators (`:focus-visible` and custom focus rings) for keyboard accessibility.
  - Interactive hover and active feedback on buttons and task cards.
  - Priority pill badges (Red for High, Amber for Medium with dark text, Teal for Low).
  - Completed task styling with subtle muted tones and strikethrough.
  - Respects user preferences via `@media (prefers-reduced-motion: reduce)`.
- **Interactivity & State (Day 3):**
  - **Data drives the DOM:** Application state stored in a `tasks` array; `renderTasks()` projects data cleanly onto `#task-list`.
  - **Dynamic Task Creation:** `submit` event handler validates inputs, builds a new task object, prepends or appends to the state, and clears the form.
  - **Input Validation:** Whitespace trimming and title validation with an inline, accessible error message (`#form-error` with `role="alert"`).
  - **Toggle Completion:** Checkbox event listener flips task status, applies `.completed` styling, and updates accessibility `aria-label` text.
  - **Task Deletion:** Delete button removes the task by its unique numeric ID and immediately re-renders the list.
  - **Empty-State Messaging:** Toggles the `#empty-message` element when zero tasks remain.
  - **Safe Rendering / XSS Prevention:** All user-supplied text is inserted safely via `textContent` rather than `innerHTML`.
- **Persistence (Day 4):**
  - **JSON and Local Storage:** Tasks are serialised with `JSON.stringify()` and stored under `task-manager.tasks`.
  - **Restore on load:** Saved tasks are parsed when the app starts; the starter list is used only when no saved value exists.
  - **Save after changes:** Adding, completing, or deleting a task writes the updated list to storage.
  - **Storage error handling:** Invalid saved JSON or unavailable/full browser storage is handled with a console message and the app continues with in-memory tasks.
- **TypeScript (Day 5):**
  - **Typed data model:** `TaskData`, `NewTaskData`, and `TaskPriority` define task shapes and allowed priority values.
  - **Class-based design:** `Task` owns task state and serialization; `TaskManager` handles the task collection and Local Storage.
  - **Strict checking:** `frontend/tsconfig.json` enables strict TypeScript checks for the source files.
  - **Compiled browser entry point:** TypeScript modules compile from `frontend/src/` to `frontend/dist/`, and `frontend/index.html` loads the result.

## Project Structure

```text
task-manager/
├── frontend/
│   ├── index.html          # Semantic page structure and compiled module entry point
│   ├── css/
│   │   └── styles.css      # Design tokens, layout, cards, badges, responsive rules
│   ├── js/                 # Prepared for browser JavaScript written in later lessons
│   ├── assets/
│   │   └── images/
│   │       └── concept.png # Original Day 1 concept presented
│   ├── src/
│   │   ├── task.ts         # Task types, interface, class, and JSON conversion
│   │   ├── task-manager.ts # Task collection and Local Storage persistence
│   │   └── main.ts         # Typed form handling and DOM rendering
│   ├── dist/               # Compiled JavaScript loaded by the browser
│   ├── package.json        # Build scripts and TypeScript development dependency
│   ├── package-lock.json   # Locked dependency versions
│   └── tsconfig.json       # Strict TypeScript compiler configuration
├── backend/
│   ├── README.md
│   ├── php/                # Series 2A: README.md and Day 1 index.php
│   ├── nodejs/             # Series 2B: prepared, no code written in Series 2A
│   └── python/             # Series 2C: prepared, no code written in Series 2A
├── README.md               # Project documentation (this file)
└── .gitignore
```

| Path | Description |
| --- | --- |
| `frontend/index.html` | The single HTML page. Contains the semantic layout, form, and script/style links. |
| `frontend/css/styles.css` | Complete stylesheet containing design tokens, two-column layout, cards, and responsive media queries. |
| `frontend/src/task.ts` | Task data types, `Task` class, and conversion from saved JSON. |
| `frontend/src/task-manager.ts` | `TaskManager` class and Local Storage persistence. |
| `frontend/src/main.ts` | Typed form handling, validation, event registration, and DOM rendering. |
| `frontend/dist/` | Compiled JavaScript modules generated by `npm run build`. |
| `frontend/package.json` / `frontend/tsconfig.json` | Build commands, TypeScript dependency, and compiler settings. |
| `frontend/assets/images/concept.png` | The original concept image from Day 1. It is the design reference for later stages. |
| `backend/` | Server-side code for Series 2, with separate folders for PHP, Node.js and Python. |
| `README.md` | Documentation covering the project, its structure, and its learning roadmap. |

Edit TypeScript source in `frontend/src/` and rebuild instead of editing generated files in `frontend/dist/`.

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge).
- Node.js and npm.
- A code editor such as Visual Studio Code.
- [Git](https://git-scm.com/) — only needed if you want to clone the repository.

The browser project is frontend-only; server-side code belongs in `backend/` for Series 2. In `frontend/`, npm installs the TypeScript compiler and builds the browser JavaScript.

### Step 1 — Get the project

Clone the repository:

```bash
git clone https://github.com/trgeorgeogilo/task-manager.git
cd task-manager
```

Alternatively, download the repository as a ZIP from GitHub and extract it.

### Step 2 — Install and build

Run these commands from the `frontend/` folder:

```bash
npm install
npm run build
```

Use `npm run watch` to rebuild automatically while editing, or `npm run typecheck` to check types without generating JavaScript.

### Step 3 — Open the project

Serve `frontend/index.html` through a local development server, as described in the next section.

## How to Run the Project

Build the TypeScript source first, then serve the project over HTTP so the browser can load the JavaScript modules.

### Option A — Open the file in your browser

Use the VS Code Live Server or Live Preview extension and open its local URL. Opening `frontend/index.html` with a `file://` URL may block module imports.

### Option B — Preview it in VS Code

1. Open the project folder in Visual Studio Code.
2. Install the **Live Preview** extension (`ms-vscode.live-server`) from the Extensions panel.
3. Right-click `frontend/index.html` in the Explorer and choose **Show Preview**, or run **Live Preview: Show Preview (Internal)** from the Command Palette (`Ctrl+Shift+P`).
4. The page opens in an embedded browser inside VS Code and refreshes when you save changes.

This option is convenient while developing, because you can edit the HTML and see the result without leaving the editor.

> **Note:** Visual Studio Code's **Live Server** extension (`ritwickdey.liveserver`) is an equally valid alternative. Either preview tool can be used — neither is a project dependency.

## How to Use the Application

The application lets you add, complete, and delete tasks. Task data is saved in Local Storage so it remains available after reloading the page.

1. Open the application using either option in [How to Run the Project](#how-to-run-the-project).
2. In the **Add Task** section, enter a **Title**. This field is required.
3. Optionally add a **Description**.
4. Choose a **Priority** — Low, Medium, or High. Medium is selected by default.
5. Optionally choose a **Due date**.
6. Click **Add Task**.

7. Tasks appear in **My Tasks**. Use the checkbox to mark a task complete or the × button to delete it.

## Progressive Development Roadmap

The project is built incrementally. The table shows the completed milestone for each day.

| Day | Topic | Focus | Project work | Status |
| --- | --- | --- | --- | --- |
| **Day 1** | HTML5 | Semantic structure and forms | Page header, add-task form, task list container, footer | **Completed** |
| **Day 2** | CSS | Layout, colour, typography, responsiveness | Stylesheet, Flexbox layout, CSS variables, priority colours, hover and focus states, responsive behaviour | **Completed** |
| **Day 3** | JavaScript | Programming fundamentals and the DOM | Reading form values, preventing default submission, creating task elements, event handling, basic task interactions | **Completed** |
| **Day 4** | Advanced JavaScript | Data modelling and persistence | Arrays and objects for tasks, JSON serialisation, Local Storage persistence | **Completed** |
| **Day 5** | TypeScript | Static typing | Interfaces, typed classes and DOM logic, strict compiler configuration, compiled browser modules | **Completed** |

### What each day adds

**Day 1 — HTML5 (complete)**
The page is divided into meaningful regions using `header`, `main`, `section`, and `footer`. The form uses `label` elements linked to inputs by `for` and `id`, an appropriate `input type="date"`, a `select`/radio controls for priority, and a `required` attribute for the title. This provides structure, accessibility, and built-in validation without any styling or scripting.

**Day 2 — CSS (complete)**
A stylesheet (`frontend/css/styles.css`) is connected to `frontend/index.html`. It establishes a design token system using CSS custom properties (`:root`), two-column card layout, responsive containers, priority badges matching the concept design, interactive hover and active states, accessible focus indicators, and mobile adaptations.

**Day 3 — JavaScript (complete)**
Interactive logic was introduced in JavaScript and is now maintained in typed TypeScript modules. The app validates form input, renders task cards with DOM methods, toggles completion, deletes tasks, and updates the empty state.

**Day 4 — Advanced JavaScript (complete)**
Tasks are structured objects stored in an array. The app serialises that array as JSON in Local Storage, restores it on load, and saves after additions, completion changes, and deletions. Parsing and storage operations are guarded so malformed data or storage errors do not stop the app from opening.

**Day 5 — TypeScript (complete)**
The application logic is written in TypeScript across `frontend/src/task.ts`, `frontend/src/task-manager.ts`, and `frontend/src/main.ts`. Strict checks validate the task interfaces, class methods, form values, and DOM interactions; `npm run build` emits browser modules in `frontend/dist/`.

> The complete five-day project is reflected in the current code.

## Learning Outcomes

After completing the full project, learners should be able to:

- Read and write clean, semantic HTML that is accessible by default.
- Turn a design reference into a responsive CSS layout.
- Explain how the DOM represents a page and how to update it safely.
- Handle form submissions and user events without relying on a framework.
- Choose appropriate data structures for application state.
- Persist and restore data using JSON and Web Storage.
- Organise small applications into cohesive, reusable objects or modules.
- Add TypeScript types to existing JavaScript and resolve compiler feedback.
- Work with Git and GitHub to track progress across the week.
- Document a project so that another person can run and understand it.

## Future Improvements

The following ideas are **not implemented**. They are reasonable next steps after the training:

- Complete the Day 2–5 roadmap described above.
- Add editing of existing tasks.
- Add filtering by status or priority, and sorting by due date.
- Add a search field for larger task lists.
- Show clear empty, loading, and error states in the task list.
- Add overdue and due-today indicators based on the due date.
- Support keyboard-only task management with visible focus styles.
- Review and validate the HTML structure, then add the missing viewport metadata for mobile rendering.
- Add automated checks for HTML validity and TypeScript type safety.
- Deploy the finished application to a static hosting service.

## Contributing

This repository is a learning project, and contributions that support that goal are welcome.

1. Fork the repository.
2. Create a branch with a descriptive name:

   ```bash
   git checkout -b feature/add-task-filter
   ```

3. Make a focused change and test it in the browser.
4. Commit with a clear message:

   ```bash
   git commit -m "Add filter for completed tasks"
   ```

5. Push the branch and open a pull request describing what changed and why.

### Suggested practice exercises

- Recreate the header and form from the concept image using only semantic HTML.
- On Day 2, style one section at a time and compare it with `frontend/assets/images/concept.png`.
- On Day 3, add a task to the list before looking at the reference solution.
- On Day 4, save tasks, reload the page, and confirm they return.
- On Day 5, add types to a single function first, then expand outward.

Please keep changes small and readable — clarity matters more than cleverness in a learning codebase.

## License

No license file is currently included in this repository. Licensing terms have not yet been specified. If you intend to reuse or distribute this project, contact the repository owner first.

---

**Training:** Introduction to Web Development — five days
**Project stage:** Day 5 — TypeScript and project completion
**Repository:** [github.com/trgeorgeogilo/task-manager](https://github.com/trgeorgeogilo/task-manager)
