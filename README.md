# JavaScript Interview Patterns

Pattern-printing programs and the most-asked JavaScript and DSA interview questions, each with a **clean solution, the approach in one line, its time complexity and a test**.

```bash
npm test            # run all tests (Node 18+, no dependencies)
npm run patterns    # print every pattern
node patterns/print-all.js 6   # print them at size 6
```

## 1. Pattern programs · [`patterns/patterns.js`](patterns/patterns.js)

Every function **returns** the pattern as a string instead of printing it, so it can be tested.

| Pattern | Example (n = 3) |
|---------|-----------------|
| Right triangle | `*` / `* *` / `* * *` |
| Inverted triangle | `* * *` / `* *` / `*` |
| Pyramid | centred `*`, `***`, `*****` |
| Inverted pyramid | the pyramid upside down |
| Diamond | pyramid + inverted pyramid |
| Hollow square | border of stars only |
| Hollow pyramid | border of the pyramid only |
| Number triangle | `1` / `1 2` / `1 2 3` |
| Floyd's triangle | `1` / `2 3` / `4 5 6` |
| Pascal's triangle | `1` / `1 1` / `1 2 1` |
| 0-1 triangle | `1` / `0 1` / `1 0 1` |
| Alphabet triangle | `A` / `A B` / `A B C` |
| Butterfly | two triangles meeting in the middle |
| Palindrome pyramid | `1` / `121` / `12321` |
| Zig-zag | stars in a wave across three rows |

```
── diamond(4) ──
   *
  ***
 *****
*******
 *****
  ***
   *
```

## 2. Arrays and strings · [`questions/arrays-strings.js`](questions/arrays-strings.js)

| Question | Approach | Time |
|----------|----------|------|
| Two Sum | hash map of value → index | O(n) |
| Valid palindrome | two pointers | O(n) |
| Valid anagram | character counts | O(n) |
| Reverse words | split, reverse, join | O(n) |
| First unique character | count, then scan | O(n) |
| Maximum subarray | Kadane's algorithm | O(n) |
| Merge two sorted arrays | two pointers | O(n + m) |
| Move zeroes | write pointer, in place | O(n) |
| Longest substring without repeats | sliding window | O(n) |
| Missing number | expected sum − actual sum | O(n) |
| Group anagrams | sorted word as key | O(n·k log k) |

## 3. Algorithms · [`questions/algorithms.js`](questions/algorithms.js)

| Question | Approach | Time |
|----------|----------|------|
| Binary search | halve the range | O(log n) |
| FizzBuzz | modulo checks | O(n) |
| Fibonacci | iterative, BigInt | O(n) |
| Valid parentheses | stack | O(n) |
| Is prime | trial division to √n | O(√n) |
| GCD | Euclid's algorithm | O(log n) |
| Rotate matrix 90° | transpose + reverse rows | O(n²) |
| Climbing stairs | dynamic programming | O(n) |
| Quick sort | pivot + recursion | O(n log n) avg |

## 4. "Build it yourself" JavaScript · [`questions/javascript.js`](questions/javascript.js)

The front-end round favourites, written the way you'd explain them on a whiteboard:

- **`debounce`** and **`throttle`**: what they are and when to use each
- **`deepClone`**: objects, arrays, `Date`, `Map`, `Set` and circular references
- **`flatten`** with optional depth
- **`curry`** and **`memoize`**
- **`promiseAll`**: `Promise.all` from scratch, keeping order and rejecting on the first error
- **`EventEmitter`** with `on`, `off`, `once` and `emit`
- **`LRUCache`** with O(1) `get` / `put` using `Map` insertion order
- **`groupBy`**

## Tips for the interview

1. Say the brute-force idea first, then improve it.
2. State the time and space complexity before you're asked.
3. Walk through a small example out loud, including an edge case (empty input, one item, duplicates).
4. Name your variables clearly. `seen`, `left`, `right` read better than `m`, `i`, `j`.

## License

MIT. Use it to prepare, fork it, add your own questions.
