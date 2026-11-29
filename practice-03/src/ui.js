export function renderTasks(tasks, container, filter = 'all') {
  container.innerHTML = '';
  const filtered = tasks.filter(t => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'Задач нет';
    container.appendChild(empty);
    return;
  }

  filtered.forEach(task => {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.dataset.id = task.id;
    if (task.completed) card.classList.add('done');

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = task.title; // безопасно, не innerHTML
    card.appendChild(title);

    const priority = document.createElement('span');
    priority.className = `priority priority-${task.priority}`;
    priority.textContent = task.priority;
    card.appendChild(priority);

    const toggleBtn = document.createElement('button');
    toggleBtn.dataset.action = 'toggle';
    toggleBtn.textContent = task.completed ? 'Вернуть' : 'Выполнить';
    card.appendChild(toggleBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.dataset.action = 'delete';
    deleteBtn.textContent = 'Удалить';
    card.appendChild(deleteBtn);

    container.appendChild(card);
  });
}