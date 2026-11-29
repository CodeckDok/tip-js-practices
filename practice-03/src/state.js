import { createTask } from './task-service.js';

export let tasks = [
  createTask(1, 'Сделать ПР3', 'high'),
  createTask(2, 'Прочитать методичку ПР4', 'medium'),
  createTask(3, 'Настроить Git', 'low'),
];