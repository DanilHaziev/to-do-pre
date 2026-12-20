let items = [
  'Сделать проектную работу',
  'Полить цветы',
  'Пройти туториал по Реакту',
  'Сделать фронт для своего проекта',
  'Прогуляться по улице в солнечный день',
  'Помыть посуду',
];

const listElement = document.querySelector('.to-do__list');
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');
const storageKey = 'to-do-tasks';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) && saved.every((task) => typeof task === 'string') ? saved : items;
  } catch {
    return items;
  }
}

function getTasksFromDOM() {
  return [...listElement.querySelectorAll('.to-do__item-text')].map((element) => element.textContent);
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function syncTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

function createItem(item) {
  const template = document.getElementById('to-do__item-template');
  const clone = template.content.querySelector('.to-do__item').cloneNode(true);
  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');

  textElement.textContent = item;
  deleteButton.addEventListener('click', () => {
    clone.remove();
    syncTasks();
  });
  duplicateButton.addEventListener('click', () => {
    listElement.prepend(createItem(textElement.textContent));
    syncTasks();
  });
  editButton.addEventListener('click', () => {
    textElement.contentEditable = 'true';
    textElement.focus();
  });
  textElement.addEventListener('blur', () => {
    textElement.contentEditable = 'false';
    syncTasks();
  });
  textElement.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      textElement.blur();
    }
  });
  return clone;
}

items = loadTasks();
items.forEach((item) => listElement.append(createItem(item)));

formElement.addEventListener('submit', (event) => {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) return;
  listElement.prepend(createItem(item));
  syncTasks();
  inputElement.value = '';
  inputElement.focus();
});
