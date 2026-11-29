"use strict";

// Задание 4. План
// Логика из вашего варианта, обёрнутая в функцию для многократных проверок.

function printPlan(totalTasks, completedTasks, dailyLimit) {
  console.log(`\n--- totalTasks = ${totalTasks}, completedTasks = ${completedTasks}, dailyLimit = ${dailyLimit} ---`);

  const isCountsValid =
    Number.isInteger(totalTasks) && totalTasks >= 0 && totalTasks <= 1000 &&
    Number.isInteger(completedTasks) && completedTasks >= 0 && completedTasks <= totalTasks;

  const isLimitValid =
    Number.isInteger(dailyLimit) && dailyLimit >= 1 && dailyLimit <= 1000;

  if (!isCountsValid) {
    console.log("Ошибка: некорректные значения totalTasks/completedTasks");
    return;
  }

  if (!isLimitValid) {
    console.log("Ошибка: дневная норма должна быть целым числом от 1 до 1000");
    return;
  }

  let remaining = totalTasks - completedTasks;
  let days = 0;

  if (remaining === 0) {
    console.log("Все задачи уже выполнены");
    console.log("Потребуется дней: 0");
    return;
  }

  console.log("Осталось задач:", remaining);

  while (remaining > 0) {
    days += 1;
    const tasksToday = Math.min(dailyLimit, remaining);
    remaining -= tasksToday;
    console.log(`День ${days}: выполнено ${tasksToday}, осталось ${remaining}`);
  }

  console.log("Потребуется дней:", days);
}

// --- Проверки ---

// Обычный случай (из примера)
printPlan(15, 0, 4);

// Граничные случаи
printPlan(0, 0, 4);        // задач нет, remaining = 0
printPlan(10, 10, 3);      // всё уже выполнено
printPlan(9, 0, 3);        // ровно делится на дневную норму
printPlan(1000, 0, 1000);  // верхние границы

// Некорректные данные
printPlan(-1, 0, 4);       // totalTasks < 0
printPlan(5, 6, 4);        // completedTasks > totalTasks
printPlan(5, 0, 0);        // dailyLimit = 0
printPlan(5, 0, -1);       // dailyLimit < 0
printPlan(5, 0, 1.5);      // dailyLimit не целое
printPlan("5", 0, 4);      // totalTasks не число