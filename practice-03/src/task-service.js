// task-service.js
let tasks = [];
let nextId = 1;

export function setTasks(newTasks) {
  tasks = newTasks.map(t => ({ ...t }));
  nextId = Math.max(0, ...tasks.map(t => Number(t.id) || 0)) + 1;
  return getTasks();
}

export function getTasks() {
  return tasks.map(t => ({ ...t })); // защитная копия
}

export function findTaskById(id) {
  return tasks.find(t => Number(t.id) === Number(id)) || null;
}

export function addTask({ title, priority = 'medium' }) {
  const trimmed = String(title ?? '').trim();
  if (!trimmed) return null;
  const task = { id: nextId++, title: trimmed, completed: false, priority };
  tasks.push(task);
  return { ...task };
}

export function setTaskCompleted(id, completed) {
  const task = tasks.find(t => Number(t.id) === Number(id));
  if (!task) return false;
  task.completed = Boolean(completed);
  return true;
}

export function removeTask(id) {
  const idx = tasks.findIndex(t => Number(t.id) === Number(id));
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
}

export function getTaskStats(sourceTasks = tasks) {
  const total     = sourceTasks.length;
  const completed = sourceTasks.filter(t => t.completed).length;
  const remaining = total - completed;
  const progress  = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, remaining, progress };
}