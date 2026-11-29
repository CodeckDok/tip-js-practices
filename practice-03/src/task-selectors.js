// task-selectors.js
export function getVisibleTasks(tasks, filter = 'all') {
  const list = Array.isArray(tasks) ? tasks : [];
  switch (filter) {
    case 'pending':
      return list.filter(t => !t.completed);
    case 'completed':
      return list.filter(t => t.completed);
    case 'all':
    default:
      return list.slice(); // новый массив, не мутируем
  }
}