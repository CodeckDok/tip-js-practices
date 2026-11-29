"use strict";

// 1) "8" + 2
{
  const result = "8" + 2;
  console.log('1) "8" + 2');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 2) "8" - 2
{
  const result = "8" - 2;
  console.log('2) "8" - 2');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 3) Number("16") + 4   <-- ваш пример
{
  const result = Number("16") + 4;
  console.log('3) Number("16") + 4');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 4) "12" > "3"
{
  const result = "12" > "3";
  console.log('4) "12" > "3"');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 5) 12 === "12"
{
  const result = 12 === "12";
  console.log('5) 12 === "12"');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 6) Number("")
{
  const result = Number("");
  console.log('6) Number("")');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 7) Number("text")
{
  const result = Number("text");
  console.log('7) Number("text")');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 8) Boolean("false")
{
  const result = Boolean("false");
  console.log('8) Boolean("false")');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 9) typeof null
{
  const result = typeof null;
  console.log('9) typeof null');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}

// 10) typeof NaN
{
  const result = typeof NaN;
  console.log('10) typeof NaN');
  console.log("Результат:", result);
  console.log("Тип результата:", typeof result);
}