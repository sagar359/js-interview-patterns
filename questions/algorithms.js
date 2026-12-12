// Classic algorithm questions.

/** Binary search on a sorted array. Returns the index or -1.  Time O(log n). */
export function binarySearch(arr, target) {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

/** FizzBuzz from 1 to n. */
export function fizzBuzz(n) {
  return Array.from({ length: n }, (_, i) => {
    const x = i + 1;
    return x % 15 === 0 ? 'FizzBuzz' : x % 3 === 0 ? 'Fizz' : x % 5 === 0 ? 'Buzz' : String(x);
  });
}

/** n-th Fibonacci number, iterative.  Time O(n), space O(1). Uses BigInt so large n stays exact. */
export function fibonacci(n) {
  let a = 0n;
  let b = 1n;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}

/** Balanced brackets: (), [], {}.  Approach: a stack.  Time O(n). */
export function isValidParentheses(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (c in pairs && stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}

/** Is n a prime number?  Time O(√n). */
export function isPrime(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
  return true;
}

/** Greatest common divisor (Euclid). */
export const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Rotate an n×n matrix 90° clockwise, in place: transpose then reverse each row. */
export function rotateMatrix(m) {
  const n = m.length;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) [m[i][j], m[j][i]] = [m[j][i], m[i][j]];
  for (const row of m) row.reverse();
  return m;
}

/** Climbing stairs: ways to reach step n taking 1 or 2 steps (dynamic programming).  Time O(n). */
export function climbStairs(n) {
  let a = 1;
  let b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

/** Quick sort (not in place, easy to explain in an interview).  Average O(n log n). */
export function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const [pivot, ...rest] = arr;
  return [...quickSort(rest.filter((x) => x < pivot)), pivot, ...quickSort(rest.filter((x) => x >= pivot))];
}
