//1. Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}
  
//2. Count Characters
function countCharacters(str) {
  return str.length;
}
//3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
//4. Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}
//5. Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

//6. Sum of Array

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
//7. Filter Array (e.g., only even numbers)
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}
//8. Factorial
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
//9. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
//10. Fibonacci Sequence (up to n terms)
function fibonacci(n) {
  let result = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) result.push(0);
    else if (i === 1) result.push(1);
    else result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}


