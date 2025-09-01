const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskbtn");
const taskList = document.getElementById("tasklist");

// Load tasks from localStorage on page load
window.onload = loadTasks;

// Add task
addBtn.addEventListener("click", addTask);

function addTask() {
  if (taskInput.value.trim() === "") return alert("Enter a task!");

  let li = document.createElement("li");
  li.innerHTML = `
    <span>${taskInput.value}</span>
    <button class="deleteBtn">❌</button>
  `;

  // Mark complete on click
  li.querySelector("span").addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Delete task
  li.querySelector(".deleteBtn").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  tasklist.appendChild(li);
  taskInput.value = "";

  saveTasks();
}

// Save tasks in localStorage
function saveTasks() {
  localStorage.setItem("tasks", tasklist.innerHTML);
}

// Load tasks from localStorage
function loadTasks() {
  tasklist.innerHTML = localStorage.getItem("tasks") || "";
}
