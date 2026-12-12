import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../patterns/patterns.js';
import * as S from '../questions/arrays-strings.js';
import * as A from '../questions/algorithms.js';
import * as J from '../questions/javascript.js';

test('patterns', () => {
  assert.equal(P.rightTriangle(3), '*\n* *\n* * *');
  assert.equal(P.pyramid(3), '  *\n ***\n*****');
  assert.equal(P.diamond(2), ' *\n***\n *');
  assert.equal(P.floydTriangle(3), '1\n2 3\n4 5 6');
  assert.equal(P.pascalTriangle(4).split('\n').at(-1).trim(), '1 3 3 1');
  assert.equal(P.palindromePyramid(3).split('\n').at(-1), '12321');
  assert.equal(P.alphabetTriangle(3), 'A\nA B\nA B C');
  assert.equal(P.hollowSquare(3), '* * *\n*   *\n* * *');
  assert.equal(P.butterfly(2), '*  *\n****\n*  *');
  assert.equal(P.binaryTriangle(3), '1\n0 1\n1 0 1');
});

test('arrays and strings', () => {
  assert.deepEqual(S.twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.equal(S.isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.equal(S.isPalindrome('race a car'), false);
  assert.equal(S.isAnagram('listen', 'silent'), true);
  assert.equal(S.isAnagram('rat', 'car'), false);
  assert.equal(S.reverseWords('  the sky  is blue '), 'blue is sky the');
  assert.equal(S.firstUniqueChar('loveleetcode'), 2);
  assert.equal(S.maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.deepEqual(S.mergeSorted([1, 3, 5], [2, 4, 6, 8]), [1, 2, 3, 4, 5, 6, 8]);
  assert.deepEqual(S.moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);
  assert.equal(S.longestUniqueSubstring('abcabcbb'), 3);
  assert.equal(S.missingNumber([3, 0, 1]), 2);
  assert.equal(S.groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']).length, 3);
});

test('algorithms', () => {
  assert.equal(A.binarySearch([1, 3, 5, 7, 9], 7), 3);
  assert.equal(A.binarySearch([1, 3, 5], 4), -1);
  assert.deepEqual(A.fizzBuzz(15).slice(-3), ['13', '14', 'FizzBuzz']);
  assert.equal(A.fibonacci(10), 55n);
  assert.equal(A.fibonacci(90), 2880067194370816120n);
  assert.equal(A.isValidParentheses('({[]})'), true);
  assert.equal(A.isValidParentheses('(]'), false);
  assert.deepEqual([2, 9, 17, 21].map(A.isPrime), [true, false, true, false]);
  assert.equal(A.gcd(48, 18), 6);
  assert.deepEqual(A.rotateMatrix([[1, 2], [3, 4]]), [[3, 1], [4, 2]]);
  assert.equal(A.climbStairs(5), 8);
  assert.deepEqual(A.quickSort([5, 3, 8, 1, 3]), [1, 3, 3, 5, 8]);
});

test('debounce calls once after the pause', async () => {
  let calls = 0;
  const d = J.debounce(() => calls++, 30);
  d(); d(); d();
  await new Promise((r) => setTimeout(r, 60));
  assert.equal(calls, 1);
});

test('throttle limits calls', () => {
  let calls = 0;
  const t = J.throttle(() => calls++, 1000);
  t(); t(); t();
  assert.equal(calls, 1);
});

test('deepClone handles nesting, dates, maps and cycles', () => {
  const src = { a: [1, { b: 2 }], d: new Date(0), m: new Map([['k', { v: 1 }]]) };
  src.self = src;
  const copy = J.deepClone(src);
  assert.notEqual(copy, src);
  assert.notEqual(copy.a[1], src.a[1]);
  assert.deepEqual(copy.a, src.a);
  assert.equal(copy.d.getTime(), 0);
  assert.notEqual(copy.m.get('k'), src.m.get('k'));
  assert.equal(copy.self, copy);
});

test('flatten, curry, memoize, groupBy', () => {
  assert.deepEqual(J.flatten([1, [2, [3, [4]]]]), [1, 2, 3, 4]);
  assert.deepEqual(J.flatten([1, [2, [3, [4]]]], 1), [1, 2, [3, [4]]]);
  const add = J.curry((a, b, c) => a + b + c);
  assert.equal(add(1)(2)(3), 6);
  assert.equal(add(1, 2)(3), 6);
  let runs = 0;
  const sq = J.memoize((x) => (runs++, x * x));
  sq(4); sq(4);
  assert.equal(runs, 1);
  assert.deepEqual(J.groupBy([{ t: 'a' }, { t: 'b' }, { t: 'a' }], 't').a.length, 2);
});

test('promiseAll keeps order and rejects on error', async () => {
  const slow = new Promise((r) => setTimeout(() => r('slow'), 20));
  assert.deepEqual(await J.promiseAll([slow, 'fast', Promise.resolve(3)]), ['slow', 'fast', 3]);
  await assert.rejects(J.promiseAll([Promise.resolve(1), Promise.reject(new Error('nope'))]), /nope/);
  assert.deepEqual(await J.promiseAll([]), []);
});

test('EventEmitter on / once / off', () => {
  const e = new J.EventEmitter();
  const got = [];
  const off = e.on('x', (v) => got.push(`on:${v}`));
  e.once('x', (v) => got.push(`once:${v}`));
  e.emit('x', 1);
  e.emit('x', 2);
  off();
  e.emit('x', 3);
  assert.deepEqual(got, ['on:1', 'once:1', 'on:2']);
});

test('LRUCache evicts the least recently used key', () => {
  const c = new J.LRUCache(2);
  c.put(1, 'a');
  c.put(2, 'b');
  c.get(1); // 1 is now most recent
  c.put(3, 'c'); // evicts 2
  assert.equal(c.get(2), -1);
  assert.equal(c.get(1), 'a');
  assert.equal(c.get(3), 'c');
});
