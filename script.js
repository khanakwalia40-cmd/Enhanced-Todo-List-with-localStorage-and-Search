// This code creates an enhanced todo list with add, complete, delete,
// search, and localStorage persistence.

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");
const taskList = document.getElementById("taskList");

let tasks = [];

// Load tasks from localStorage on startup
window.addEventListener("load", function () {
  const stored = localStorage.getItem("tasks");
  if (stored) {
    tasks = JSON.parse(stored);
  }
  renderTasks();
});

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create a unique ID
function generateId() {
  return Date.now().toString() + Math.random().toString(16).slice(2);
}

// Add task
addBtn.addEventListener("click", function () {
  const text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task");
    return;
  }

  const newTask = {
    id: generateId(),
    text: text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = "";
});

// Toggle completion
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// Render tasks with optional search filter
function renderTasks() {
  const query = searchInput.value.toLowerCase();
  taskList.innerHTML = "";

  tasks
    .filter(task => task.text.toLowerCase().includes(query))
    .forEach(task => {
      const li = document.createElement("li");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const span = document.createElement("span");
      span.innerText = task.text;
      if (task.completed) {
        span.classList.add("completed");
      }

      const delBtn = document.createElement("button");
      delBtn.innerText = "Delete";
      delBtn.addEventListener("click", () => deleteTask(task.id));

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(delBtn);

      taskList.appendChild(li);
    });
}

// Live search
searchInput.addEventListener("input", renderTasks);
