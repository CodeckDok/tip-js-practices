import { getTaskStats } from './task-selectors.js';


const PRIORITY_LABELS = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = 'task-card';
  li.dataset.taskId = String(task.id);
  if (task.completed) {
    li.classList.add('is-completed');
  }

  const title = document.createElement('h3');
  title.className = 'task-title';
  title.textContent = task.title; // только текст, без HTML
  li.append(title);

  const status = document.createElement('span');
  status.className = 'task-status';
  status.textContent = task.completed ? 'Выполнена' : 'В работе';
  li.append(status);

  const priority = document.createElement('span');
  priority.className = 'task-priority';
  priority.textContent = PRIORITY_LABELS[task.priority] ?? 'Низкий';
  li.append(priority);

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const toggleButton = document.createElement('button');
  toggleButton.type = 'button';
  toggleButton.dataset.action = 'toggle';
  toggleButton.setAttribute('aria-pressed', String(task.completed));

  const toggleLabel = document.createElement('span');
  toggleLabel.className = 'action-label';
  toggleLabel.textContent = 'Выполнена';
  toggleButton.append(toggleLabel);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.dataset.action = 'delete';

  const deleteLabel = document.createElement('span');
  deleteLabel.className = 'action-label';
  deleteLabel.textContent = 'Удалить';
  deleteButton.append(deleteLabel);

  actions.append(toggleButton, deleteButton);
  li.append(actions);

  return li;
}

export function renderTaskList(listElement, tasks) {
  const cards = tasks.map(createTaskElement);
  listElement.replaceChildren(...cards);
}

export function renderSummary(summaryElement, tasks, visibleCount) {
  const stats = getTaskStats(tasks);

  summaryElement.querySelector('[data-stat="total"]').textContent = stats.total;
  summaryElement.querySelector('[data-stat="completed"]').textContent = stats.completed;
  summaryElement.querySelector('[data-stat="pending"]').textContent = stats.pending;
  summaryElement.querySelector('[data-stat="progress"]').textContent =
    `${stats.progress.toFixed(1)}%`;
  summaryElement.querySelector('[data-stat="visible"]').textContent = visibleCount;
}

export function renderEmptyState(messageElement, total, visibleCount) {
  if (total === 0 && visibleCount === 0) {
    messageElement.textContent = 'Список задач пуст.';
    messageElement.hidden = false;
  } else if (total > 0 && visibleCount === 0) {
    messageElement.textContent = 'Нет задач по выбранному фильтру.';
    messageElement.hidden = false;
  } else {
    messageElement.textContent = '';
    messageElement.hidden = true;
  }
}