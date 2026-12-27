"use strict";

// ---- Constants & Storage ----
const STORAGE_KEY = "kazi.tasks.v1";
const NAME_KEY = "kazi.name.v1";
const PRIORITY_KEY = "kazi.priority.v1";
const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;
const DEFAULT_TASKS = [
  { id: 1, title: "Pay KPLC token", done: false, priority: "high" },
  { id: 2, title: "Buy unga", done: true, priority: "normal" },
  { id: 3, title: "Revise loops", done: false, priority: "high" },
  {
    id: 4,
    title: "Inspect <b>broader</b> wiring",
    done: false,
    priority: "high",
  },
  {
    id: 5,
    title: "Send weekly ledger summary",
    done: false,
    priority: "normal",
  },
];
// Inside FILTERS:
week: ((task) => {
  if (task.done || !task.dueDate) return false;
  const due = new Date(task.dueDate).getTime();
  if (Number.isNaN(due)) return false;
  const now = Date.now();
  return due >= now && due <= now + MS_PER_WEEK;
},
  function saveTasks(nextTasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
    } catch (error) {
      console.warn("Could not save tasks to localStorage:", error);
      setStatus("Could not save tasks to local storage.");
    }
  });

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
        (task.priority === "normal" || task.priority === "high"),
    );
  } catch (error) {
    console.warn(
      "Saved tasks were unreadable; resetting to empty list:",
      error,
    );
    return [];
  }
}

function loadName() {
  try {
    return localStorage.getItem(NAME_KEY);
  } catch (error) {
    console.warn("Could not read saved name:", error);
    return null;
  }
}

function saveName(name) {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch (error) {
    console.warn("Could not save name:", error);
  }
}

function loadPriority() {
  try {
    const saved = localStorage.getItem(PRIORITY_KEY);
    return saved === "normal" || saved === "high" ? saved : "normal";
  } catch (error) {
    console.warn("Could not read saved priority:", error);
    return "normal";
  }
}

function savePriority(priority) {
  try {
    localStorage.setItem(PRIORITY_KEY, priority);
  } catch (error) {
    console.warn("Could not save priority:", error);
  }
}

// ---- State & Filters ----
let tasks = loadTasks();
let editingId = null;
let currentFilter = "all";

const FILTERS = {
  all: () => true,
  active: (t) => !t.done,
  done: (t) => Boolean(t.done),
  overdue: (t) => Boolean(t.dueDate) && !t.done,
};

// ---- Elements ----
const list = document.querySelector("#task-list");
const countEl = document.querySelector("#task-count");
const template = document.querySelector("#task-template");
const markAllBtn = document.querySelector("#mark-all-done");
const clearBtn = document.querySelector("#clear-done");
const deleteAllBtn = document.querySelector("#delete-all-btn");
const exportBtn = document.querySelector("#export-btn");
const exportOutput = document.querySelector("#export-output");
const statusEl = document.querySelector("#status");

const addForm = document.querySelector("#add-form");
const titleInput = document.querySelector("#new-task");
const priorityInput = document.querySelector("#new-priority");
const addError = document.querySelector("#add-error");

const greetingEl = document.querySelector("#greeting");
const nameForm = document.querySelector("#name-form");
const nameInput = document.querySelector("#name-input");
const filterGroup = document.querySelector(".filters");

// ---- Status & Commit ----
function setStatus(message) {
  if (statusEl) {
    statusEl.textContent = message;
  }
}

function commit(nextTasks, statusMessage = "") {
  tasks = nextTasks;
  saveTasks(tasks);
  renderTasks();
  if (statusMessage) {
    setStatus(statusMessage);
  }
}

// ---- Data functions (change state, save, then render) ----
function nextId() {
  return tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
}

function addTask(title, priority) {
  const nextTasks = [...tasks, { id: nextId(), title, done: false, priority }];
  commit(nextTasks, `Added "${title}".`);
}

function toggleTask(id) {
  const nextTasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  );
  commit(nextTasks);
}

function togglePriority(id) {
  const nextTasks = tasks.map((task) =>
    task.id === id
      ? { ...task, priority: task.priority === "high" ? "normal" : "high" }
      : task,
  );
  commit(nextTasks);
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

const headerDateEl = document.getElementById("header-date");
const headerClockEl = document.getElementById("header-clock");

function updateHeaderClock() {
  const now = new Date();
  if (headerDateEl) {
    headerDateEl.textContent = now.toLocaleDateString("en-KE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  if (headerClockEl) {
    headerClockEl.textContent = now.toLocaleTimeString("en-KE", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }
}

updateHeaderClock();
window.setInterval(updateHeaderClock, 1000);

function saveEdit(id, newTitle) {
  const title = newTitle.trim();
  const task = tasks.find((t) => t.id === id);
  const taken = tasks.some(
    (t) => t.id !== id && t.title.toLowerCase() === title.toLowerCase(),
  );

  let nextTasks = tasks;
  if (task && title !== "" && !taken) {
    nextTasks = tasks.map((t) => (t.id === id ? { ...t, title } : t));
  }
  editingId = null;
  commit(nextTasks);
}

function cancelEdit() {
  editingId = null;
  renderTasks();
}

function deleteTask(id) {
  const shownBefore = sortByDue(visibleTasks());
  const index = shownBefore.findIndex((t) => t.id === id);
  const nextTasks = tasks.filter((t) => t.id !== id);

  if (editingId === id) {
    editingId = null;
  }

  commit(nextTasks, "Task deleted.");

  if (!list) return;
  const items = list.querySelectorAll(".task");
  if (items.length > 0 && index !== -1) {
    const next = items[Math.min(index, items.length - 1)];
    const target = next.querySelector(".task-check, .edit-btn, .delete-btn");
    if (target) {
      target.focus();
      return;
    }
  }
  if (titleInput) {
    titleInput.focus();
  }
}

function markAllDone() {
  const nextTasks = tasks.map((task) => ({ ...task, done: true }));
  commit(nextTasks, "Marked all tasks as done.");
}

function clearCompleted() {
  const removedEditing =
    editingId !== null && tasks.some((t) => t.id === editingId && t.done);
  const nextTasks = tasks.filter((t) => !t.done);
  if (removedEditing) {
    editingId = null;
  }
  commit(nextTasks, "Cleared completed tasks.");
}

function deleteAllTasks() {
  if (!confirm("Delete all tasks?")) return;
  editingId = null;
  commit([], "All tasks deleted.");
}

function sortByDue(items) {
  return [...items].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });
}

function visibleTasks() {
  const predicate = FILTERS[currentFilter] || FILTERS.all;
  return tasks.filter(predicate);
}
// Inside listeners:
document.addEventListener("keydown", (event) => {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const active = document.activeElement;
  const isTypingField =
    active &&
    (active.tagName === "INPUT" ||
      active.tagName === "TEXTAREA" ||
      active.tagName === "SELECT" ||
      active.isContentEditable);

  if (isTypingField || !searchInput) return;

  event.preventDefault();
  searchInput.focus();
  searchInput.select();
});
// ---- Rendering ----
function renderGreeting() {
  if (!greetingEl || !nameForm) return;
  const savedName = loadName();
  if (savedName && savedName.trim()) {
    greetingEl.textContent = `Karibu, ${savedName.trim()}`;
    greetingEl.hidden = false;
    nameForm.hidden = true;
  } else {
    greetingEl.hidden = true;
    nameForm.hidden = false;
  }
}

function createTaskItem(task) {
  const li = template.content.firstElementChild.cloneNode(true);
  li.dataset.id = String(task.id);
  li.dataset.priority = task.priority;
  li.classList.toggle("done", task.done);

  const badge = li.querySelector(".badge");
  badge.textContent = task.priority === "high" ? "High" : "Normal";
  badge.setAttribute(
    "aria-label",
    `Priority: ${task.priority}. Click to toggle`,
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
  const shown = sortByDue(visibleTasks());

  if (list) {
    list.textContent = "";
    if (shown.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent =
        tasks.length === 0 ? "No tasks yet." : "No matching tasks.";
      list.append(empty);
    } else {
      shown.forEach((task) => list.append(createTaskItem(task)));
    }
  }

  if (filterGroup) {
    filterGroup.querySelectorAll("[data-filter]").forEach((btn) => {
      const pressed = btn.dataset.filter === currentFilter;
      btn.setAttribute("aria-pressed", String(pressed));
    });
  }

  const left = tasks.filter((t) => !t.done).length;
  if (countEl) {
    countEl.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;
  }

  if (markAllBtn) {
    markAllBtn.disabled = tasks.length === 0 || left === 0;
  }

  if (clearBtn) {
    clearBtn.disabled = !tasks.some((t) => t.done);
  }
}

// ---- Event listeners ----
if (nameForm && nameInput) {
  nameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const cleaned = nameInput.value.trim();
    if (!cleaned) return;
    saveName(cleaned);
    nameForm.reset();
    renderGreeting();
    setStatus(`Saved greeting for ${cleaned}.`);
  });
}

if (priorityInput) {
  priorityInput.value = loadPriority();
  priorityInput.addEventListener("change", () => {
    savePriority(priorityInput.value);
  });
}

if (addForm && titleInput && priorityInput) {
  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title === "") {
      addError.textContent = "Type a task first.";
      titleInput.focus();
      return;
    }
    const exists = tasks.some(
      (task) => task.title.toLowerCase() === title.toLowerCase(),
    );
    if (exists) {
      addError.textContent = "You already have that task.";
      titleInput.focus();
      return;
    }
    addError.textContent = "";
    const chosenPriority = priorityInput.value;
    savePriority(chosenPriority);
    addTask(title, chosenPriority);
    addForm.reset();
    priorityInput.value = loadPriority();
    titleInput.focus();
  });
}

if (filterGroup) {
  filterGroup.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
}

if (list) {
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
}

if (markAllBtn) {
  markAllBtn.addEventListener("click", markAllDone);
}

if (clearBtn) {
  clearBtn.addEventListener("click", clearCompleted);
}

if (deleteAllBtn) {
  deleteAllBtn.addEventListener("click", deleteAllTasks);
}

if (exportBtn && exportOutput) {
  exportBtn.addEventListener("click", () => {
    exportOutput.textContent = JSON.stringify(tasks, null, 2);
    exportOutput.hidden = false;
    setStatus("Backup JSON updated below.");
  });
}
// In Elements
const searchInput = document.querySelector("#search");

// In State (do NOT save searchTerm or editingId to localStorage)
let searchTerm = "";

function countFor(filterName) {
  const predicate = FILTERS[filterName] || FILTERS.all;
  return tasks.filter(predicate).length;
}

function visibleTasks() {
  const predicate = FILTERS[currentFilter] || FILTERS.all;
  return tasks
    .filter(predicate)
    .filter((task) => task.title.toLowerCase().includes(searchTerm));
}

function emptyMessage() {
  if (tasks.length === 0) return "No tasks yet. Add one above.";
  const typed = searchInput ? searchInput.value.trim() : "";
  if (typed) return `No tasks match "${typed}".`;
  const messages = {
    active: "Nothing left to do. Well done.",
    done: "No completed tasks yet.",
    overdue: "Nothing overdue.",
  };
  return messages[currentFilter] || "No tasks to show.";
}

function renderTasks() {
  const shown = sortByDue(visibleTasks());

  if (list) {
    list.textContent = "";
    if (shown.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = emptyMessage();
      list.append(empty);
    } else {
      shown.forEach((task) => list.append(createTaskItem(task)));
    }
  }

  if (filterGroup) {
    filterGroup.querySelectorAll("[data-filter]").forEach((btn) => {
      const name = btn.dataset.filter;
      const pressed = name === currentFilter;
      const baseLabel =
        btn.dataset.label || btn.textContent.replace(/\s*\(\d+\)$/, "");
      btn.setAttribute("aria-pressed", String(pressed));
      btn.textContent = `${baseLabel} (${countFor(name)})`;
    });
  }

  const left = tasks.filter((t) => !t.done).length;
  if (countEl) {
    countEl.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;
  }

  if (markAllBtn) {
    markAllBtn.disabled = tasks.length === 0 || left === 0;
  }

  if (clearBtn) {
    clearBtn.disabled = !tasks.some((t) => t.done);
  }
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    renderTasks();
  });
}
// ---- Start ----
renderGreeting();
renderTasks();
