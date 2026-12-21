const tasks = [
  { id: 1, title: "Pay KPLC token", done: false, priority: "high" },
  { id: 2, title: "Buy unga", done: true, priority: "normal" },
  { id: 3, title: "Revise loops", done: false, priority: "high" },
];

const template = document.querySelector("#task-template");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createTaskItem(task) {
  const li = template.content.firstElementChild.cloneNode(true);
  li.dataset.id = String(task.id);
  li.dataset.priority = task.priority;
  li.classList.toggle("done", task.done);

  const checkbox = li.querySelector(".task-check");
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as done`);

  li.querySelector(".task-title").textContent = task.title;
  li.querySelector(".badge").textContent =
    task.priority === "high" ? "High" : "Normal";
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
    list.append(el("li", "empty", "No tasks yet. Add one above."));
    return;
  }

  tasks.forEach((task) => {
    list.append(createTaskItem(task));
  });
}

renderTasks();
const taskList = document.querySelector("#task-list");

taskList.addEventListener("click", (event) => {
  const li = event.target.closest(".task");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (event.target.closest(".delete-btn")) {
    console.log("Delete", id);
  } else if (event.target.closest(".task-check")) {
    console.log("Toggle", id);
  }
});
