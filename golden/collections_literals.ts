declare function key(): string;
declare function next(): number;
declare const list: number[];
declare const map: Map<string, number>;
export {};

let at = "a";
let count = 0;
const change = () => (at = "b", 1);

const computed = { [at]: 1, [key()]: 2, [`${at}!`]: 3 };
const changed = { [at]: change(), after: at };
const several = { first: next(), [at]: change(), last: count++ };
const kept = { first: count, [at]: (at = "c"), last: at };
const before = { [count++]: count, [count]: count++ };
const nested = { a: { b: count++ }, c: count, d: [count++, count] };
const functions = { [at]: () => at, plain() { return 1; }, [key()]() { return 2; } };
const later = { n: count++, plain() { return 1; }, [at]() { return 2; }, arrow: () => 3, end() {} };
print(computed, changed, several, kept, before, nested, functions, later);

const made = new Map<string, number>([[at, change()], ["b", next()]]);
const held = new Map<string, number>([["a", next()], [at, change()], [at, 1]]);
const counted = new Map<string, number>([["a", count++], [at, count]]);
const set = new Set([at, `${change()}`, at]);
print(made, held, counted, set);

print([count, count++, count], [next(), next()], [at, change(), at]);
print([...list, count, count++, ...map, next()]);
