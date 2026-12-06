const PRIORITIES = ["low", "medium", "high"];
const TITLE_MIN = 1;
const TITLE_MAX = 100;

const ok   = (payload) => ({ ok: true, ...payload });
const fail = (error)   => ({ ok: false, error });

export function createTask(id, title, priority = "medium") {
  if (!Number.isSafeInteger(id) || id < 1) {
    return fail("id должен быть положительным целым числом");
  }
  if (typeof title !== "string") {
    return fail("title должен быть строкой");
  }
  const normalized = title.trim();
  if (normalized.length < TITLE_MIN || normalized.length > TITLE_MAX) {
    return fail(`длина title должна быть от ${TITLE_MIN} до ${TITLE_MAX}`);
  }
  if (!PRIORITIES.includes(priority)) {
    return fail(`priority должен быть одним из: ${PRIORITIES.join(", ")}`);
  }
  return ok({ task: { id, title: normalized, completed: false, priority } });
}

export function findTaskById(tasks, id) {
  return tasks.find((task) => task.id === id);
}

export function getPendingTasks(tasks) {
  return tasks.filter((task) => task.completed === false);
}

export function getTaskTitles(tasks) {
  return tasks.map((task) => task.title);
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const progress = total === 0 ? 0 : (completed / total) * 100;
  return { total, completed, pending, progress };
}

export function addTask(tasks, id, title, priority) {
  if (tasks.some((task) => task.id === id)) {
    return fail(`задача с id=${id} уже существует`);
  }
  const created = createTask(id, title, priority);
  if (!created.ok) {
    return created;
  }
  return ok({ tasks: [...tasks, created.task] });
}

export function setTaskCompleted(tasks, id, completed) {
  if (typeof completed !== "boolean") {
    return fail("completed должен быть true или false");
  }
  if (!tasks.some((task) => task.id === id)) {
    return fail(`задача с id=${id} не найдена`);
  }
  const next = tasks.map((task) =>
    task.id === id ? { ...task, completed } : task,
  );
  return ok({ tasks: next });
}

export function renameTask(tasks, id, title) {
  if (typeof title !== "string") {
    return fail("title должен быть строкой");
  }
  const normalized = title.trim();
  if (normalized.length < TITLE_MIN || normalized.length > TITLE_MAX) {
    return fail(`длина title должна быть от ${TITLE_MIN} до ${TITLE_MAX}`);
  }
  if (!tasks.some((task) => task.id === id)) {
    return fail(`задача с id=${id} не найдена`);
  }
  const next = tasks.map((task) =>
    task.id === id ? { ...task, title: normalized } : task,
  );
  return ok({ tasks: next });
}

export function removeTask(tasks, id) {
  if (!tasks.some((task) => task.id === id)) {
    return fail(`задача с id=${id} не найдена`);
  }
  return ok({ tasks: tasks.filter((task) => task.id !== id) });
}