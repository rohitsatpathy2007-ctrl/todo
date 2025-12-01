// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add button event
document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText
  };

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTask(task);

  taskInput.value = "";
}

// Display a single task
function displayTask(task) {
  const ul = document.getElementById("taskList");

  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);
  li.innerHTML = `
    ${task.text}
    <button class="deleteBtn">Delete</button>
  `;

  // Delete event
  li.querySelector(".deleteBtn").addEventListener("click", () => {
    deleteTask(task.id);
  });

  ul.appendChild(li);
}

// Load all tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => displayTask(task));
}

// Delete task function
function deleteTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  document.querySelector(`li[data-id="${id}"]`).remove();
}
