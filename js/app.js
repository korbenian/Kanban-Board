// js/app.js
import { columns as initialColumns } from "./state.js";
import { addTask, deleteTask } from "./add&del.js";
import { loadFromLocalStorage } from "./localSave.js";

let columns = loadFromLocalStorage() || initialColumns;

const app = document.getElementById("app");

function renderBoard() {
  app.innerHTML = "";

  columns.forEach(col => {
    const colEl = document.createElement("div");
    colEl.className = "column";

    colEl.innerHTML = `
      <h2>${col.title}</h2>
      <div class="tasks"></div>
      <button class="addBTN">Add</button>
    `;
    app.appendChild(colEl);

    const tasksEl = colEl.querySelector(".tasks");
    const addBTN = colEl.querySelector(".addBTN");

    // Рендер задач
    col.tasks.forEach((t, index) => {
      tasksEl.appendChild(createTaskElement(col.id, t, index));
    });

    // Добавление задачи
    addBTN.addEventListener("click", () => {
      const input = document.createElement("input");
      input.className = "taskInput";
      input.placeholder = "Enter task...";
      tasksEl.appendChild(input);
      input.focus();

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && input.value.trim()) {
          addTask(columns, col.id, input.value);
          renderBoard();
        }
      });
    });
  });
}

function createTaskElement(columnId, text, index) {
  const task = document.createElement("div");
  task.className = "taskItem";

  task.innerHTML = `
    <span>${text}</span>
    <button class="deleteBTN">✖</button>
  `;

  task.querySelector(".deleteBTN").addEventListener("click", () => {
    deleteTask(columns, columnId, index);
    renderBoard();
  });

  return task;
}

// Старт
renderBoard();
