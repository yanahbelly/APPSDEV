const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

/* Load tasks from localStorage */
function loadTasks() {
  const stored = localStorage.getItem("tasks");
  tasks = stored ? JSON.parse(stored) : [];
}

/* Save tasks to localStorage */
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Render UI */
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.dataset.id = task.id;

    li.innerHTML = `
      <span data-action="toggle">${task.text}</span>
      <button class="delete-btn" data-action="delete">✕</button>
    `;

    taskList.appendChild(li);
  });
}

/* Add task */
function addTask(text) {
  if (!text.trim()) return;

  const newTask = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

/* Delete task */
function deleteTask(id) {
  tasks = tasks.filter(task => task.id != id);
  saveTasks();
  renderTasks();
}

/* Toggle completion */
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id == id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

/* Event: Add button */
addBtn.addEventListener("click", () => {
  addTask(taskInput.value);
  taskInput.value = "";
});

/* Event: Enter key */
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask(taskInput.value);
    taskInput.value = "";
  }
});

/* Event delegation for task actions */
taskList.addEventListener("click", (e) => {
  const id = e.target.closest("li")?.dataset.id;
  const action = e.target.dataset.action;

  if (!id) return;

  if (action === "delete") {
    deleteTask(id);
  }

  if (action === "toggle") {
    toggleTask(id);
  }
});

/* Init */
loadTasks();
renderTasks();