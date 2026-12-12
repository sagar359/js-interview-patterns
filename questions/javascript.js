// "Implement it yourself" JavaScript questions, common in front-end interviews.

/** debounce: run fn only after `wait` ms have passed without another call (e.g. a search box). */
export function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/** throttle: run fn at most once every `wait` ms (e.g. a scroll handler). */
export function throttle(fn, wait) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= wait) {
      last = now;
      fn.apply(this, args);
    }
  };
}

/** Deep clone plain objects, arrays, Dates, Maps and Sets, handling circular references. */
export function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);
  if (value instanceof Date) return new Date(value);
  if (value instanceof Map) {
    const m = new Map();
    seen.set(value, m);
    value.forEach((v, k) => m.set(deepClone(k, seen), deepClone(v, seen)));
    return m;
  }
  if (value instanceof Set) {
    const s = new Set();
    seen.set(value, s);
    value.forEach((v) => s.add(deepClone(v, seen)));
    return s;
  }
  const out = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  seen.set(value, out);
  for (const key of Reflect.ownKeys(value)) out[key] = deepClone(value[key], seen);
  return out;
}

/** Flatten a nested array to a given depth (default: fully). */
export function flatten(arr, depth = Infinity) {
  return arr.reduce(
    (out, x) => (Array.isArray(x) && depth > 0 ? out.concat(flatten(x, depth - 1)) : out.concat([x])),
    [],
  );
}

/** curry: f(a, b, c) can be called as f(a)(b)(c), f(a, b)(c), etc. */
export function curry(fn) {
  return function curried(...args) {
    return args.length >= fn.length ? fn.apply(this, args) : (...more) => curried.apply(this, [...args, ...more]);
  };
}

/** memoize: cache results by arguments. */
export function memoize(fn, key = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return (...args) => {
    const k = key(...args);
    if (!cache.has(k)) cache.set(k, fn(...args));
    return cache.get(k);
  };
}

/** Promise.all from scratch: resolves with all results in order, rejects on the first error. */
export function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const list = [...items];
    const results = new Array(list.length);
    let done = 0;
    if (list.length === 0) return resolve(results);
    list.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value;
        if (++done === list.length) resolve(results);
      }, reject);
    });
  });
}

/** A tiny event emitter with on, off, once and emit. */
export class EventEmitter {
  #events = new Map();

  on(name, fn) {
    if (!this.#events.has(name)) this.#events.set(name, new Set());
    this.#events.get(name).add(fn);
    return () => this.off(name, fn);
  }

  off(name, fn) {
    this.#events.get(name)?.delete(fn);
  }

  once(name, fn) {
    const wrapper = (...args) => {
      this.off(name, wrapper);
      fn(...args);
    };
    return this.on(name, wrapper);
  }

  emit(name, ...args) {
    for (const fn of [...(this.#events.get(name) || [])]) fn(...args);
  }
}

/** LRU cache with O(1) get/put, using Map's insertion order. */
export class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value); // move to "most recent"
    return value;
  }

  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value); // oldest
  }
}

/** groupBy: { [key]: items[] } */
export function groupBy(items, keyFn) {
  return items.reduce((out, item) => {
    const k = typeof keyFn === 'function' ? keyFn(item) : item[keyFn];
    (out[k] ||= []).push(item);
    return out;
  }, {});
}
