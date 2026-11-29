"use strict";

// Задание 3. Прогресс
// Логика из вашего варианта, обёрнутая в функцию для многократных проверок.

function printProgress(totalTasks, completedTasks) {
  console.log(`\n--- totalTasks = ${totalTasks}, completedTasks = ${completedTasks} ---`);

  const isTotalValid =
    Number.isInteger(totalTasks) && totalTasks >= 0 && totalTasks <= 1000;
  const isCompletedValid =
    Number.isInteger(completedTasks) &&
    completedTasks >= 0 &&
    completedTasks <= totalTasks;

  if (!isTotalValid || !isCompletedValid) {
    console.log("Ошибка: проверьте корректность количества задач");
    return;
  }

  if (totalTasks === 0 && completedTasks === 0) {
    console.log("Задач пока нет");
    return;
  }

  const remainingTasks = totalTasks - completedTasks;
  const progressPercent = (completedTasks / totalTasks) * 100;

  let status;
  if (completedTasks === 0) {
    status = "Не начато";
  } else if (completedTasks === totalTasks) {
    status = "Завершено";
  } else {
    status = "В работе";
  }

  console.log("Всего задач:", totalTasks);
  console.log("Выполнено:", completedTasks);
  console.log("Осталось:", remainingTasks);
  console.log(`Прогресс: ${progressPercent.toFixed(1)}%`);
  console.log("Статус:", status);
}

// --- Проверки ---

// Обычный случай (из примера)
printProgress(12, 5);

// Граничные случаи
printProgress(0, 0);    // задач нет
printProgress(10, 0);   // ничего не выполнено
printProgress(10, 10);  // всё выполнено
printProgress(1000, 500); // верхняя граница totalTasks

// Некорректные данные
printProgress(-1, 5);   // totalTasks < 0
printProgress(5, -1);   // completedTasks < 0
printProgress(5, 11);   // completedTasks > totalTasks
printProgress(1001, 5); // totalTasks > 1000
printProgress("5", 3);  // totalTasks не число
printProgress(5, 2.5);  // completedTasks не целое