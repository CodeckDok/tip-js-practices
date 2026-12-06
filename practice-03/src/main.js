import { demoTasks } from './task-selectors.js';
// импорты сервисных функций и функций отрисовки у вас уже должны быть:
import {
  findTaskById,
  setTaskCompleted,
  removeTask,
} from './task-service.js';
import {
  getVisibleTasks,
} from './task-selectors.js';
import {
  renderTaskList,
  renderSummary,
  renderEmptyState,
} from './task-view.js';

let currentTasks = [];        // важно: let, не const
let currentFilter = 'all';

const elements = {
  list:     document.querySelector('#task-list'),
  summary:  document.querySelector('#task-summary'),
  empty:    document.querySelector('#task-empty'),
  message:  document.querySelector('#task-message'),
  filters:  document.querySelector('#task-filters'),
};

// Подписки — один раз
elements.list.addEventListener('click', handleTaskListClick);
elements.filters.addEventListener('click', handleFilterClick);

function init() {
  currentTasks = [...demoTasks];   // копия, чтобы не мутировать исходный массив
  currentFilter = 'all';
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function handleTaskListClick(event) {
  const button = event.target.closest('button[data-action]');
  if (!button || !elements.list.contains(button)) {
    return;
  }

  const action = button.dataset.action;
  if (action !== 'toggle' && action !== 'delete') {
    return;
  }

  const card = button.closest('li[data-task-id]');
  if (!card) {
    return;
  }

  const rawId = card.dataset.taskId;
  const id = Number(rawId);

  if (!Number.isSafeInteger(id) || id <= 0) {
    elements.message.textContent = 'Некорректный идентификатор задачи';
    return;
  }

  const task = findTaskById(currentTasks, id);
  if (!task) {
    elements.message.textContent = `Задача с id=${id} не найдена`;
    return;
  }

  const result = action === 'toggle'
    ? setTaskCompleted(currentTasks, id, !task.completed)
    : removeTask(currentTasks, id);

  if (!result.ok) {
    elements.message.textContent = result.error;
    return;
  }

  currentTasks = result.tasks;
  elements.message.textContent = '';
  renderApp();
  restoreTaskFocus(id, action);
}

function handleFilterClick(event) {
  const button = event.target.closest('button[data-filter]');
  if (!button || !elements.filters.contains(button)) {
    return;
  }

  const filter = button.dataset.filter;
  if (!['all', 'pending', 'completed'].includes(filter)) {
    return;
  }

  currentFilter = filter;
  elements.message.textContent = '';
  renderApp();
}

function renderApp() {
  const visibleTasks = getVisibleTasks(currentTasks, currentFilter);

  renderTaskList(elements.list, visibleTasks);
  renderSummary(elements.summary, currentTasks, visibleTasks.length);
  renderEmptyState(elements.empty, currentTasks.length, visibleTasks.length);

  elements.filters.querySelectorAll('button[data-filter]').forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function restoreTaskFocus(id, action) {
  const card = elements.list.querySelector(`li[data-task-id="${id}"]`);
  const target = card?.querySelector(`button[data-action="${action}"]`);
  if (target) {
    target.focus();
  } else {
    // карточка удалена — вернём фокус в разумное место
    elements.list.focus?.();
  }
}