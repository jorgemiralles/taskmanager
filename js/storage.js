'use strict';

const STORAGE_KEY = 'taskmanager.tasks';

// Throws if the saved data cannot be read or is not a JSON array.
function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return [];

  const tasks = JSON.parse(saved);
  if (!Array.isArray(tasks)) throw new Error('Saved tasks are not an array');
  return tasks;
}

// Throws if the browser rejects the write, for example when storage is full.
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
