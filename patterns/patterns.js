// Classic pattern-printing questions, asked in almost every fresher interview.
// Each function RETURNS the pattern as a string (rows joined with "\n"),
// which makes them easy to test. Run `npm run patterns` to print them all.

/** Right triangle of stars
 * *
 * * *
 * * * */
export function rightTriangle(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) rows.push('* '.repeat(i).trim());
  return rows.join('\n');
}

/** Inverted right triangle */
export function invertedTriangle(n) {
  const rows = [];
  for (let i = n; i >= 1; i--) rows.push('* '.repeat(i).trim());
  return rows.join('\n');
}

/** Pyramid (centred)
 *     *
 *    ***
 *   ***** */
export function pyramid(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) rows.push(' '.repeat(n - i) + '*'.repeat(2 * i - 1));
  return rows.join('\n');
}

/** Inverted pyramid */
export function invertedPyramid(n) {
  const rows = [];
  for (let i = n; i >= 1; i--) rows.push(' '.repeat(n - i) + '*'.repeat(2 * i - 1));
  return rows.join('\n');
}

/** Diamond: a pyramid on top of an inverted pyramid (middle row shared) */
export function diamond(n) {
  const top = pyramid(n).split('\n');
  const bottom = invertedPyramid(n).split('\n').slice(1);
  return [...top, ...bottom].join('\n');
}

/** Hollow square
 * * * * *
 * *     *
 * * * * * */
export function hollowSquare(n) {
  const rows = [];
  for (let i = 0; i < n; i++) {
    let row = '';
    for (let j = 0; j < n; j++) {
      const edge = i === 0 || i === n - 1 || j === 0 || j === n - 1;
      row += edge ? '* ' : '  ';
    }
    rows.push(row.trimEnd());
  }
  return rows.join('\n');
}

/** Hollow pyramid: only the border of the pyramid */
export function hollowPyramid(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    const width = 2 * i - 1;
    let row = '';
    for (let j = 0; j < width; j++) {
      row += i === n || j === 0 || j === width - 1 ? '*' : ' ';
    }
    rows.push(' '.repeat(n - i) + row);
  }
  return rows.join('\n');
}

/** Number triangle
 * 1
 * 1 2
 * 1 2 3 */
export function numberTriangle(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) rows.push(Array.from({ length: i }, (_, j) => j + 1).join(' '));
  return rows.join('\n');
}

/** Floyd's triangle: consecutive numbers
 * 1
 * 2 3
 * 4 5 6 */
export function floydTriangle(n) {
  const rows = [];
  let k = 1;
  for (let i = 1; i <= n; i++) {
    const row = [];
    for (let j = 0; j < i; j++) row.push(k++);
    rows.push(row.join(' '));
  }
  return rows.join('\n');
}

/** Pascal's triangle: each number is the sum of the two above it */
export function pascalTriangle(n) {
  const rows = [];
  let row = [1];
  for (let i = 0; i < n; i++) {
    rows.push(' '.repeat(n - i - 1) + row.join(' '));
    const next = [1];
    for (let j = 1; j < row.length; j++) next.push(row[j - 1] + row[j]);
    next.push(1);
    row = next;
  }
  return rows.join('\n');
}

/** 0-1 triangle (alternating, starting with 1 on each odd row)
 * 1
 * 0 1
 * 1 0 1 */
export function binaryTriangle(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    const row = [];
    for (let j = 1; j <= i; j++) row.push((i + j) % 2 === 0 ? 1 : 0);
    rows.push(row.join(' '));
  }
  return rows.join('\n');
}

/** Alphabet triangle
 * A
 * A B
 * A B C */
export function alphabetTriangle(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    rows.push(Array.from({ length: i }, (_, j) => String.fromCharCode(65 + j)).join(' '));
  }
  return rows.join('\n');
}

/** Butterfly
 * *      *
 * **    **
 * ***  ***
 * ********
 * ***  ***
 * **    **
 * *      * */
export function butterfly(n) {
  const rows = [];
  const line = (i) => '*'.repeat(i) + ' '.repeat(2 * (n - i)) + '*'.repeat(i);
  for (let i = 1; i <= n; i++) rows.push(line(i));
  for (let i = n - 1; i >= 1; i--) rows.push(line(i));
  return rows.join('\n');
}

/** Number pyramid (palindrome rows)
 *    1
 *   121
 *  12321 */
export function palindromePyramid(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    let row = '';
    for (let j = 1; j <= i; j++) row += j;
    for (let j = i - 1; j >= 1; j--) row += j;
    rows.push(' '.repeat(n - i) + row);
  }
  return rows.join('\n');
}

/** Zig-zag across 3 rows */
export function zigzag(cols) {
  const grid = [[], [], []];
  for (let c = 0; c < cols; c++) {
    const r = [2, 1, 0, 1][c % 4];
    for (let row = 0; row < 3; row++) grid[row].push(row === r ? '*' : ' ');
  }
  return grid.map((r) => r.join('').trimEnd()).join('\n');
}

export const ALL = {
  rightTriangle, invertedTriangle, pyramid, invertedPyramid, diamond, hollowSquare, hollowPyramid,
  numberTriangle, floydTriangle, pascalTriangle, binaryTriangle, alphabetTriangle, butterfly,
  palindromePyramid, zigzag,
};
