// Shrunk from generated programs: flow through chained operators and functions called where
// they are written, arrow functions beside conditional expressions, and object literals in unions.
interface P { q: number }
declare function given(): number | undefined;
declare const fo: () => { o?: P };
declare const x: boolean;
declare const p: P;
let a = given();
let b = 1;

// What each `??` of a chain knows.
print(a ?? given() ?? a ?? 1, (a ?? (x ? b : undefined) ?? 3) + 1);

// A declaration runs whenever it is called; an expression keeps what cannot change.
const sure = given() ?? 1;
export let flag = true;
function later() { return flag ?? 2; }
if (sure !== undefined) print(() => sure + 1);

// Flow goes through a function called at once.
(() => { a = 1; })();
print(a + 1);
let late: number;
(() => { late = 1; if (late > 3) return; late = 2; })();
print(late + 1);

// A default that calls its own function.
function again(n = again(1)): number { return n; }

// `(` after `?` opens an arrow function only when what follows allows it.
print(x ? (x ? a : b) : 0, x ? (b) : (y: number) => y, x ? (b) : (y: number): number => y);
print(x ? ({ q }: P): number => q : undefined, x ? ({ q: b }) : 3, x ? (b = 2) : 4);
print(({ q }: P): number => q, ([q]: number[]): number => q, x ? async (y: number): Promise<number> => y : 1);
const pick: (y: number) => number = x ? y => (y) : z => ({ z }).z;

// A union of object literals has the properties of each.
print((fo().o || {}).q);
const either = x ? { l: 1 } : { r: 2 };
print(either.l, either.r);

// An empty object could be anything that is there.
const empty = {};
if (empty) print(empty || 1);

export { later, again, pick };
