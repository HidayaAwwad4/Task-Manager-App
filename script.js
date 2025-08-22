class Task {
  constructor(name, completed = false) {
    this.id = '_' + Math.random().toString(36).substr(2, 9);
    this.name = name;
    this.completed = completed;
  }
}

class TaskManager {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    this.taskList = document.getElementById("taskList");
    this.taskInput = document.getElementById("taskInput");
    this.addTaskBtn = document.getElementById("addTaskBtn");
    this.currentFilter = "all";

    this.addTaskBtn.addEventListener("click", () => this.addTask());
    this.taskInput.addEventListener("keypress", e => {
      if(e.key === "Enter") this.addTask();
    });

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.currentFilter = btn.id;
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderTasks();
      });
    });

    this.renderTasks();
  }

  saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask() {
    const taskName = this.taskInput.value.trim();
    if(!taskName) { alert("Task cannot be empty!"); return; }
    if(this.tasks.some(t => t.name === taskName)) { alert("Task already exists!"); return; }

    const newTask = new Task(taskName);
    this.tasks.push(newTask);
    this.taskInput.value = "";
    this.saveTasks();
    this.renderTasks();
  }

  toggleComplete(taskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if(task) task.completed = !task.completed;
    this.saveTasks();
    this.renderTasks();
  }

  editTask(taskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if(!task) return;
    const newName = prompt("Edit task:", task.name);
    if(newName === null) return;
    const trimmed = newName.trim();
    if(!trimmed) { alert("Task cannot be empty!"); return; }
    task.name = trimmed;
    this.saveTasks();
    this.renderTasks();
  }

  deleteTask(taskId) {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    this.saveTasks();
    this.renderTasks();
  }

  renderTasks() {
    this.taskList.innerHTML = "";

    let sortedTasks = this.tasks.slice().sort((a, b) => a.completed - b.completed);
    if(this.currentFilter === "active") sortedTasks = sortedTasks.filter(t => !t.completed);
    if(this.currentFilter === "completed") sortedTasks = sortedTasks.filter(t => t.completed);

    sortedTasks.forEach(task => {
      const card = document.createElement("div");
      card.className = "task-card";

      card.innerHTML = `
        <div class="d-flex align-items-center">
          <input type="checkbox" ${task.completed ? "checked" : ""} class="form-check-input me-3">
          <span class="task-text ${task.completed ? "completed" : ""}">${task.name}</span>
        </div>
        <div class="btn-group">
          <button class="btn-edit btn btn-sm btn-primary"><i class="bi bi-pencil"></i></button>
          <button class="btn-delete btn btn-sm btn-danger"><i class="bi bi-trash3"></i></button>
        </div>
      `;

      const checkbox = card.querySelector("input[type='checkbox']");
      const text = card.querySelector(".task-text");
      const editBtn = card.querySelector(".btn-edit");
      const deleteBtn = card.querySelector(".btn-delete");

      checkbox.addEventListener("change", () => this.toggleComplete(task.id));
      editBtn.addEventListener("click", () => this.editTask(task.id));
      deleteBtn.addEventListener("click", () => this.deleteTask(task.id));

      this.taskList.appendChild(card);
    });
  }
}

// تهيئة التطبيق
const taskManager = new TaskManager();
