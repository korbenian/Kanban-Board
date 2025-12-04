// js/localSave.js
export function saveToLocalStorage(columns) {
  localStorage.setItem("board", JSON.stringify(columns));
}

export function loadFromLocalStorage() {
  const data = localStorage.getItem("board");
  return data ? JSON.parse(data) : null;
}

