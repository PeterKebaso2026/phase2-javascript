const STORAGE_KEYS = {
  tasks: "kazi.tasks.v1",
  priority: "kazi.priority.v1",
};

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const LOCALE = "en-KE";

const addForm = document.getElementById("add-form");
const titleInput =
  document.getElementById("new-title") || document.getElementById("new-task");
const priorityInput = document.getElementById("new-priority");
const dueInput = document.getElementById("new-due");
const addErrorEl = document.getElementById("add-error");
const taskCountEl = document.getElementById("task-count");
const taskListEl = document.getElementById("task-list");
const statusEl = document.getElementById("status");
const markAllBtn = document.getElementById("mark-all-done");
const clearBtn = document.getElementById("clear-completed");

  function getSortedTasks(items) {
  return items.slice().sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });
}
let statusTimerId = null;
let tasks = [];

function startOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function addDays(date, days) {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

function parseLocalDate(isoDate) {
  if (typeof isoDate !== "string" || !ISO_DATE_RE.test(isoDate)) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day, 0, 0, 0, 0);
  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

function normalizeDueDate(rawValue) {
  const trimmed = typeof rawValue === "string" ? rawValue.trim() : "";
  if (!trimmed) return "";
  return parseLocalDate(trimmed) ? trimmed : "";
}

function daysUntil(isoDate) {
  const due = parseLocalDate(isoDate);
  if (!due) return null;
  return Math.round((due.getTime() - startOfToday().getTime()) / MS_PER_DAY);
}

function formatDate(isoDate) {
  const parsed = parseLocalDate(isoDate);
  if (!parsed) return "";
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(parsed);
}

function dueLabel(isoDate) {
  const days = daysUntil(isoDate);
  if (days === null) return "";
  if (days < 0) {
    const overdue = Math.abs(days);
    return `Overdue by ${overdue} ${overdue === 1 ? "day" : "days"}`;
  }
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due ${formatDate(isoDate)}`;
}

function dueToneClass(isoDate, completed) {
  if (completed) return "is-done";
  const days = daysUntil(isoDate);
  if (days === null) return "";
  if (days < 0) return "is-overdue";
  if (days === 0) return "is-today";
  if (days <= 2) return "is-soon";
  return "is-upcoming";
}

function setStatus(message) {
  if (!statusEl) return;
  statusEl.textContent = message;
  window.clearTimeout(statusTimerId);
  if (message) {
    statusTimerId = window.setTimeout(() => {
      statusEl.textContent = "";
    }, 3000);
  }
}

function setAddError(message) {
  if (!addErrorEl) return;
  addErrorEl.textContent = message;
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tasks);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.title === "string")
      .map((item) => ({
        id:
          typeof item.id === "string" && item.id
            ? item.id
            : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: item.title.trim(),
        priority: item.priority === "high" ? "high" : "normal",
        dueDate: normalizeDueDate(item.dueDate),
        completed: Boolean(item.completed),
      }))
      .filter((item) => item.title.length > 0);
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
}

function restorePriorityPreference() {
  if (!priorityInput) return;
  const saved = localStorage.getItem(STORAGE_KEYS.priority);
  if (saved === "high" || saved === "normal") {
    priorityInput.value = saved;
  }
}

function updateTaskCount() {
  if (!taskCountEl) return;
  const remaining = tasks.filter((task) => !task.completed).length;
  const total = tasks.length;
  if (total === 0) {
    taskCountEl.textContent = "No tasks yet";
    return;
  }
  taskCountEl.textContent = `${remaining} remaining of ${total}`;
}

function createTaskItem(task) {
  const li = document.createElement("li");
  const dueOffset = task.dueDate ? daysUntil(task.dueDate) : null;
const isOverdue = !task.completed && dueOffset !== null && dueOffset < 0;

li.className = [
  "task-item",
  task.completed ? "is-completed" : "",
  isOverdue ? "overdue" : ""
]
  .filter(Boolean)
  .join(" ");
  li.dataset.id = task.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as completed`);

  const titleEl = document.createElement("span");
  titleEl.className = "task-title";
  titleEl.textContent = task.title;

  const metaEl = document.createElement("div");
  metaEl.className = "task-meta";

  const priorityBadge = document.createElement("span");
  priorityBadge.className = `badge priority-${task.priority}`;
  priorityBadge.textContent = task.priority === "high" ? "High" : "Normal";
  metaEl.appendChild(priorityBadge);

  if (task.dueDate) {
    const timeEl = document.createElement("time");
    timeEl.className = "task-date";
    timeEl.dateTime = task.dueDate;
    timeEl.textContent = formatDate(task.dueDate);
    metaEl.appendChild(timeEl);

    const tone = dueToneClass(task.dueDate, task.completed);
    const labelText = task.completed ? "Completed" : dueLabel(task.dueDate);
    if (labelText) {
      const dueBadge = document.createElement("span");
      dueBadge.className = `badge due-badge ${tone}`.trim();
      dueBadge.textContent = labelText;
      metaEl.appendChild(dueBadge);
    }
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("aria-label", `Delete "${task.title}"`);

  li.append(checkbox, titleEl, metaEl, deleteBtn);
  return li;
}

function renderTasks() {
  updateTaskCount();
  if (!taskListEl) return;

  taskListEl.replaceChildren();
  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Karibu — add a task above to get started.";
    taskListEl.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const task of tasks) {
    fragment.appendChild(createTaskItem(task));
  }
  taskListEl.appendChild(fragment);
}

function addTask(event) {
  event.preventDefault();
  setAddError("");

  const title = titleInput ? titleInput.value.trim() : "";
  if (!title) {
    setAddError("Please enter a task title.");
    titleInput?.focus();
    return;
  }

  const priority = priorityInput?.value === "high" ? "high" : "normal";
  const rawDue = dueInput ? dueInput.value.trim() : "";
  if (rawDue && !parseLocalDate(rawDue)) {
    setAddError("Please choose a valid due date.");
    dueInput?.focus();
    return;
  }

  const newTask = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    priority,
    dueDate: rawDue,
    completed: false,
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();

  if (titleInput) titleInput.value = "";
  if (dueInput) dueInput.value = "";
  titleInput?.focus();
  setStatus(`Added "${title}".`);
}

function toggleTask(id, completed) {
  const target = tasks.find((task) => task.id === id);
  if (!target) return;
  target.completed = completed;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  const target = tasks.find((task) => task.id === id);
  if (!target) return;
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
  setStatus(`Deleted "${target.title}".`);
}

function markAllCompleted() {
  if (tasks.length === 0) return;
  tasks = tasks.map((task) => ({ ...task, completed: true }));
  saveTasks();
  renderTasks();
  setStatus("Marked all tasks as completed.");
}

function clearCompleted() {
  const before = tasks.length;
  tasks = tasks.filter((task) => !task.completed);
  if (tasks.length === before) return;
  saveTasks();
  renderTasks();

  setStatus("Cleared completed tasks.");
}

function bindEvents() {
  addForm?.addEventListener("submit", addTask);

  priorityInput?.addEventListener("change", () => {
    const value = priorityInput.value === "high" ? "high" : "normal";
    localStorage.setItem(STORAGE_KEYS.priority, value);
  });

  taskListEl?.addEventListener("change", (event) => {
    const target = event.target;
    if (
      !(target instanceof HTMLInputElement) ||
      !target.classList.contains("task-check")
    ) {
      return;
    }
    const item = target.closest(".task-item");
    if (!item?.dataset.id) return;
    toggleTask(item.dataset.id, target.checked);
  });

  taskListEl?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const btn = target.closest(".delete-btn");
    if (!btn) return;
    const item = btn.closest(".task-item");
    if (!item?.dataset.id) return;
    deleteTask(item.dataset.id);
  });

  markAllBtn?.addEventListener("click", markAllCompleted);

  clearBtn?.addEventListener("click", () => {
    if (window.confirm("Clear all completed tasks?")) {
      clearCompleted();
    }
  });
}

// ---- Start ----
restorePriorityPreference();
tasks = loadTasks();
bindEvents();
renderTasks();
const DUE_REFRESH_MS = 60 * 1000;
let dueRefreshId = null;
let lastDayKey = toDayKey(startOfToday());

function toDayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function startDueRefreshLoop() {
  if (dueRefreshId !== null) {
    clearInterval(dueRefreshId);
  }

  dueRefreshId = window.setInterval(() => {
    const todayKey = toDayKey(startOfToday());
    if (todayKey !== lastDayKey) {
      lastDayKey = todayKey;
      renderTasks();
    }
  }, DUE_REFRESH_MS);
}
// ---- Start ----
restorePriorityPreference();
tasks = loadTasks();
bindEvents();
renderTasks();
startDueRefreshLoop();

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  const todayKey = toDayKey(startOfToday());
  if (todayKey !== lastDayKey) {
    lastDayKey = todayKey;
    renderTasks();
  }
});
