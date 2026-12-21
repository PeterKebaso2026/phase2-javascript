const tasks = [
  { id: 1, title: "Pay KPLC token", done: false, priority: "high" },
  { id: 2, title: "Buy unga", done: true, priority: "normal" },
  { id: 3, title: "Revise loops", done: false, priority: "high" },
];

function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = "task";
  li.dataset.id = String(task.id);

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = task.priority === "high" ? "High" : "Normal";

  li.append(title, badge);
  if (task.done) {
    li.classList.add("done");
  }
  return li;
}

function renderTaskCount(list) {
  const countEl = document.querySelector("#task-count");
  const remaining = list.filter((task) => !task.done).length;
  countEl.textContent = `${remaining} remaining of ${list.length} tasks`;
}

function renderTasks() {
  const list = document.querySelector("#task-list");
  list.textContent = "";

  renderTaskCount(tasks);

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No tasks yet.";
    list.append(empty);
    return;
  }

  tasks.forEach((task) => {
    list.append(createTaskItem(task));
  });
}

renderTasks();
