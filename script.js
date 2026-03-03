let taskList = [];

// Elements
let taskInput = document.querySelector("#taskInput");
let taskBtn = document.querySelector("#addBtn");
let filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// Add Task
function addTask() {
  let myTask = taskInput.value.trim();
  if (myTask === "") return;

  taskList.push({
    text: myTask,
    completed: false
  });

  taskInput.value = "";
  displayTask();
}

// Display Tasks
function displayTask() {
  let taskUL = document.querySelector("#taskList");
  taskUL.innerHTML = "";

  taskList.forEach((task, index) => {

    // Filter
    if ((currentFilter === "active" && task.completed) ||
        (currentFilter === "completed" && !task.completed)) {
      return;
    }

    let taskItem = document.createElement("li");
    taskItem.classList.add("task-item");
    if (task.completed) taskItem.classList.add("completed");

    taskItem.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
      <span class="task-text">${task.text}</span>
      <button class="delete-btn">X</button>
    `;

    // Checkbox toggle
    taskItem.querySelector(".task-checkbox").addEventListener("change", function () {
      taskList[index].completed = !taskList[index].completed;
      displayTask();
    });

    // Delete
    taskItem.querySelector(".delete-btn").addEventListener("click", function () {
      taskList.splice(index, 1);
      displayTask();
    });

    taskUL.appendChild(taskItem);
  });
}

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    displayTask();
  });
});

// Add task events
taskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});