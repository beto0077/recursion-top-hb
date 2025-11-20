import { bindFibonacciForm, displayFibonacciGrid } from "./display";

function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
}

function fibsRec(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prev = fibsRec(n - 1);
  return [...prev, prev[prev.length - 1] + prev[prev.length - 2]];
}

function evaluateNumber(number) {
  displayFibonacciGrid(fibsRec(Number(number)));
}

bindFibonacciForm(evaluateNumber);
// console.log("Fibonacci with loop:");
// console.log(`Fibonacci of 0 => ${fibs(0)}`);
// console.log(`Fibonacci of 1 => ${fibs(1)}`);
// console.log(`Fibonacci of 2 => ${fibs(2)}`);
// console.log(`Fibonacci of 3 => ${fibs(3)}`);
// console.log(`Fibonacci of 5 => ${fibs(5)}`);
// console.log(`Fibonacci of 8 => ${fibs(8)}`);
// console.log("Fibonacci with recursion:");
// console.log(`Fibonacci of 0 => ${fibsRec(0)}`);
// console.log(`Fibonacci of 1 => ${fibsRec(1)}`);
// console.log(`Fibonacci of 2 => ${fibsRec(2)}`);
// console.log(`Fibonacci of 3 => ${fibsRec(3)}`);
// console.log(`Fibonacci of 5 => ${fibsRec(5)}`);
// console.log(`Fibonacci of 8 => ${fibsRec(8)}`);