// Array and string questions, with the approach and complexity for each.

/** Two Sum: indices of the two numbers that add up to target.
 * Approach: one pass with a map of value -> index.  Time O(n), space O(n). */
export function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}

/** Valid palindrome, ignoring case and non-alphanumeric characters.
 * Approach: two pointers from both ends.  Time O(n), space O(1). */
export function isPalindrome(s) {
  const ok = (c) => /[a-z0-9]/i.test(c);
  let i = 0;
  let j = s.length - 1;
  while (i < j) {
    if (!ok(s[i])) i++;
    else if (!ok(s[j])) j--;
    else if (s[i++].toLowerCase() !== s[j--].toLowerCase()) return false;
  }
  return true;
}

/** Are two strings anagrams?
 * Approach: count characters.  Time O(n), space O(k) for k distinct characters. */
export function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const count = new Map();
  for (const c of a) count.set(c, (count.get(c) || 0) + 1);
  for (const c of b) {
    if (!count.get(c)) return false;
    count.set(c, count.get(c) - 1);
  }
  return true;
}

/** Reverse the words in a sentence, collapsing extra spaces.  Time O(n). */
export function reverseWords(s) {
  return s.trim().split(/\s+/).reverse().join(' ');
}

/** Index of the first non-repeating character, or -1.  Time O(n). */
export function firstUniqueChar(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) || 0) + 1);
  for (let i = 0; i < s.length; i++) if (count.get(s[i]) === 1) return i;
  return -1;
}

/** Maximum subarray sum (Kadane's algorithm).
 * Approach: keep the best sum ending here; restart when it goes negative.  Time O(n), space O(1). */
export function maxSubarray(nums) {
  let best = nums[0];
  let current = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

/** Merge two sorted arrays into one sorted array.  Time O(n + m). */
export function mergeSorted(a, b) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return out.concat(a.slice(i), b.slice(j));
}

/** Move all zeros to the end, keeping the order of the rest (in place).  Time O(n), space O(1). */
export function moveZeroes(nums) {
  let write = 0;
  for (const n of nums) if (n !== 0) nums[write++] = n;
  while (write < nums.length) nums[write++] = 0;
  return nums;
}

/** Length of the longest substring without repeating characters.
 * Approach: sliding window with last-seen positions.  Time O(n). */
export function longestUniqueSubstring(s) {
  const last = new Map();
  let start = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (last.has(s[i]) && last.get(s[i]) >= start) start = last.get(s[i]) + 1;
    last.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}

/** Find the missing number in 0..n.  Approach: expected sum minus actual sum.  Time O(n). */
export function missingNumber(nums) {
  const n = nums.length;
  return (n * (n + 1)) / 2 - nums.reduce((s, x) => s + x, 0);
}

/** Group anagrams together.  Time O(n · k log k) for words of length k. */
export function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}
