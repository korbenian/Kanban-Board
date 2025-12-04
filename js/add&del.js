// js/addDel.js
import { saveToLocalStorage } from "./localSave.js";

export function addTask(columns, columnId, text) {
  const col = columns.find(c => c.id === columnId);
  col.tasks.push(text);
  saveToLocalStorage(columns);
}

export function deleteTask(columns, columnId, index) {
  const col = columns.find(c => c.id === columnId);
  col.tasks.splice(index, 1);
  saveToLocalStorage(columns);
}
