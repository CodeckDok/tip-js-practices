// Фильтрация задач по режиму. Исходный массив не меняется,
// порядок сохраняется, результат — всегда новый массив.
export function getVisibleTasks(tasks, filter = "all") {
  if (filter === "pending") {
    return tasks.filter((task) => task.completed === false);
  }

  if (filter === "completed") {
    return tasks.filter((task) => task.completed === true);
  }

  return [...tasks];
}