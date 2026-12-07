'use strict';

const form = document.getElementById('task-form');
const fields = document.getElementById('task-fields');
const formTitle = document.getElementById('form-title');
const titleInput = document.getElementById('title');
const dateInput = document.getElementById('date');
const descriptionInput = document.getElementById('description');
const statusInput = document.getElementById('status');
const submitButton = document.getElementById('submit-button');
const cancelButton = document.getElementById('cancel-button');
const message = document.getElementById('message');
const emptyMessage = document.getElementById('empty-message');
const taskTable = document.getElementById('task-table');
const taskList = document.getElementById('task-list');

let tasks = [];
let editingId = null;

// Saves before updating memory, so the screen matches what is stored if saving fails.
function commitTasks(newTasks) {
  try {
    saveTasks(newTasks);
  } catch {
    message.textContent = 'The task changes could not be saved.';
    return false;
  }
  tasks = newTasks;
  message.textContent = '';
  render();
  return true;
}

function render() {
  taskList.replaceChildren(...tasks.map(createRow));
  taskTable.hidden = tasks.length === 0;
  emptyMessage.hidden = tasks.length > 0;
}

function createRow(task) {
  const row = document.createElement('tr');
  const actions = createCell('Actions', '');
  actions.append(
    createButton('Edit', task, () => startEditing(task)),
    createButton('Delete', task, () => deleteTask(task))
  );
  row.append(
    createCell('Title', task.title),
    createCell('Date', task.date),
    createCell('Description', task.description),
    createCell('Status', task.status),
    actions
  );
  return row;
}

// The label is shown next to the value on narrow screens.
function createCell(label, text) {
  const cell = document.createElement('td');
  cell.dataset.label = label;
  cell.textContent = text;
  return cell;
}

function createButton(text, task, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.setAttribute('aria-label', `${text} ${task.title}`);
  button.addEventListener('click', onClick);
  return button;
}

function startEditing(task) {
  editingId = task.id;
  titleInput.value = task.title;
  dateInput.value = task.date;
  descriptionInput.value = task.description;
  statusInput.value = task.status;
  titleInput.setCustomValidity('');
  formTitle.textContent = 'Edit task';
  submitButton.textContent = 'Save changes';
  cancelButton.hidden = false;
  titleInput.focus();
}

function resetForm() {
  editingId = null;
  form.reset();
  titleInput.setCustomValidity('');
  formTitle.textContent = 'New task';
  submitButton.textContent = 'Add task';
  cancelButton.hidden = true;
  titleInput.focus();
}

function deleteTask(task) {
  if (!confirm(`Delete "${task.title}"?`)) return;

  const deleted = commitTasks(tasks.filter(({ id }) => id !== task.id));
  if (deleted && editingId === task.id) resetForm();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const values = {
    title: titleInput.value.trim(),
    date: dateInput.value,
    description: descriptionInput.value.trim(),
    status: statusInput.value
  };

  // The native "required" check accepts a title made only of spaces.
  if (values.title === '') {
    titleInput.setCustomValidity('Enter a title.');
    titleInput.reportValidity();
    return;
  }

  const newTasks = editingId === null
    ? [...tasks, { id: crypto.randomUUID(), ...values }]
    : tasks.map((task) => (task.id === editingId ? { ...task, ...values } : task));

  if (commitTasks(newTasks)) resetForm();
});

titleInput.addEventListener('input', () => titleInput.setCustomValidity(''));

cancelButton.addEventListener('click', () => {
  message.textContent = '';
  resetForm();
});

try {
  tasks = loadTasks();
  render();
} catch {
  // Disabling the form prevents overwriting data that could not be read.
  tasks = [];
  taskList.replaceChildren();
  fields.disabled = true;
  message.textContent = 'Saved tasks could not be loaded.';
}
