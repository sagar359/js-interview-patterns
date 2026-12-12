// Prints every pattern: npm run patterns  (or: node patterns/print-all.js 6)
import { ALL } from './patterns.js';

const n = Number(process.argv[2]) || 5;
for (const [name, fn] of Object.entries(ALL)) {
  console.log(`\n── ${name}(${name === 'zigzag' ? n * 3 : n}) ──`);
  console.log(fn(name === 'zigzag' ? n * 3 : n));
}
