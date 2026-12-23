"use strict";

// ---- Constants & Storage ----
const STORAGE_KEY = "kazi.tasks.v1";

const DEFAULT_TASKS = [
  { id: 1, title: "Pay KPLC token", done: false, priority: "high" },
  { id: 2, title: "Buy unga", done: true, priority: "normal" },
  { id: 3, title: "Revise loops", done: false, priority: "high" },
  { id: 4, title: "Inspect <b>brooder</b> wiring", done: false, priority: "high" },
  { id: 5, title: "Send weekly ledger summary", done: false, priority: "normal" },
];

function saveTasks(nextTasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
  } catch (error) {
    console.warn("Could not save tasks to localStorage:", error);
  }
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return DEFAULT_TASKS.map((task) => ({ ...task }));
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (task) =>
        task &&
        typeof task.id === "number" &&
        typeof task.title === "string" &&
        typeof task.done === "boolean" &&
        (task.priority === "normal" || task.priority === "high")
    );
  } catch (error) {
    console.warn("Saved tasks were unreadable; resetting to empty list:", error);
    return [];
  }
}

// ---- State ----
let tasks = loadTasks();
let editingId = null;

// ---- Elements ----
const list = document.querySelector("#task-list");
const countEl = document.querySelector("#task-count");
const template = document.querySelector("#task-template");
const markAllBtn = document.querySelector("#mark-all-done");
const clearBtn = document.querySelector("#clear-done");

const addForm = document.querySelector("#add-form");
const titleInput = document.querySelector("#new-title");
const priorityInput = document.querySelector("#new-priority");
const addError = document.querySelector("#add-error");

// ---- Data functions (change state, save, then render) ----
function nextId() {
  return tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
}

function addTask(title, priority) {
  tasks.push({ id: nextId(), title, done: false, priority });
  saveTasks(tasks);
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  saveTasks(tasks);
  renderTasks();
}

function togglePriority(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.priority = task.priority === "high" ? "normal" : "high";
  saveTasks(tasks);
  renderTasks();
}

function startEditing(id) {
  if (!tasks.some((t) => t.id === id)) return;
  editingId = id;
  renderTasks();
  const input = list.querySelector(".edit-input");
  if (!input) return;
  input.focus();
  input.select();
}

function saveEdit(id, newTitle) {
  const title = newTitle.trim();
  const task = tasks.find((t) => t.id === id);
  const taken = tasks.some(
    (t) => t.id !== id && t.title.toLowerCase() === title.toLowerCase()
  );

  if (task && title !== "" && !taken) {
    task.title = title;
    saveTasks(tasks);
  }

  editingId = null;
  renderTasks();
}

function cancelEdit() {
  editingId = null;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  if (editingId === id) {
    editingId = null;
  }
  saveTasks(tasks);
  renderTasks();
}

function markAllDone() {
  tasks.forEach((task) => {
    task.done = true;
  });
  saveTasks(tasks);
  renderTasks();
}

function clearCompleted() {
  const removedEditing =
    editingId !== null && tasks.some((t) => t.id === editingId && t.done);
  tasks = tasks.filter((t) => !t.done);
  if (removedEditing) {
    editingId = null;
  }
  saveTasks(tasks);
  renderTasks();
}

// ---- Rendering ----
function createTaskItem(task) {
  const li = template.content.firstElementChild.cloneNode(true);
  li.dataset.id = String(task.id);
  li.dataset.priority = task.priority;
  li.classList.toggle("done", task.done);

  const badge = li.querySelector(".badge");
  badge.textContent = task.priority === "high" ? "High" : "Normal";
  badge.setAttribute(
    "aria-label",
    `Priority: ${task.priority}. Click to toggle`
  );

  const checkbox = li.querySelector(".task-check");
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as done`);

  const titleEl = li.querySelector(".task-title");
  if (task.id === editingId) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "edit-input";
    input.value = task.title;
    input.maxLength = 80;
    input.setAttribute("aria-label", "Edit task title");
    titleEl.replaceWith(input);
  } else {
    titleEl.textContent = task.title;
  }

  return li;
}

function renderTasks() {
  list.textContent = "";

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.priority === b.priority) return 0;
    return a.priority === "high" ? -1 : 1;
  });

  sortedTasks.forEach((task) => {
    list.append(createTaskItem(task));
  });

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks yet.";
    list.append(empty);
  }

  const left = tasks.filter((t) => !t.done).length;
  countEl.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;

  if (markAllBtn) {
    markAllBtn.disabled = tasks.length === 0 || left === 0;
  }

  if (clearBtn) {
    clearBtn.disabled = !tasks.some((t) => t.done);
  }
}

// ---- Event listeners ----
addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();

  if (title === "") {
    addError.textContent = "Type a task first.";
    titleInput.focus();
    return;
  }

  const exists = tasks.some(
    (task) => task.title.toLowerCase() === title.toLowerCase()
  );
  if (exists) {
    addError.textContent = "You already have that task.";
    titleInput.focus();
    return;
  }

  addError.textContent = "";
  addTask(title, priorityInput.value);
  addForm.reset();
  titleInput.focus();
});

list.addEventListener("click", (event) => {
  const li = event.target.closest(".task");
  if (!li) return;
  const id = Number(li.dataset.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  if (event.target.closest(".delete-btn")) {
    if (confirm(`Delete "${task.title}"?`)) {
      deleteTask(id);
    }
  } else if (event.target.closest(".task-check")) {
    toggleTask(id);
  } else if (event.target.closest(".badge")) {
    togglePriority(id);
  } else if (event.target.closest(".edit-btn")) {
    startEditing(id);
  }
});

list.addEventListener("dblclick", (event) => {
  const titleEl = event.target.closest(".task-title");
  if (!titleEl) return;
  const li = titleEl.closest(".task");
  if (!li) return;
  startEditing(Number(li.dataset.id));
});

list.addEventListener("keydown", (event) => {
  if (!event.target.matches(".edit-input")) return;
  const li = event.target.closest(".task");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.key === "Enter") {
    event.preventDefault();
    saveEdit(id, event.target.value);
  } else if (event.key === "Escape") {
    cancelEdit();
  }
});

if (markAllBtn) {
  markAllBtn.addEventListener("click", markAllDone);
}

if (clearBtn) {
  clearBtn.addEventListener("click", clearCompleted);
}

// ---- Start ----
renderTasks();