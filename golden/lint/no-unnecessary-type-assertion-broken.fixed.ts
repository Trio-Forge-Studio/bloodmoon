// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: without the assertion a variable is more, a call may infer something else, or the next line or the word before belongs to the value
declare const n: number;
declare const maybe: number | undefined;
declare const loose: boolean;
declare function same<V>(v: V): V;
declare function use(...args: Array<unknown>): number;
let a: number | undefined = maybe;
let b: number | undefined = maybe;
b = maybe;
use(same({ a: n }));
const c = n;
const d = use
(n > 1 ? use : use)(1);
function e() { returnn; }
use(loose === loose ?? n > 1);
let f = (loose ? "a" : "b");
if (nin [1]) use(1);
declare const some: { x: number; y?: string };
function g({ x = 1 } = {}) { return x; }
function h({ x = undefined } = {}) { return x; }
function i({ x } = {} as { x?: number }) { return x; }
function j({ x } = some as { x: number }) { return x; }
function k({ x: { y = 1 } = {} } = {}) { return y; }
function l([y = 1] = [] as Array<number>) { return y; }
const { x: m = 1 } = {} as { x?: number };
declare const opt: { x?: number };
declare function take(f: (v: { x?: number }) => void): void;
function o({ x = 1 } = opt, { y = "" } = some as { y: string }, {} = {} as { x?: number }) { return [x, y]; }
const p = ({ x = 1 } = {}): number => x;
take(({ x = 1 } = {}) => print(x));
take(function ({ x = 1 } = {}) { print(x); });
class Q { constructor({ x = 1 } = {}) { print(x); } r({ ...x } = {}) { print(x); } }
export { a, b, c, d, e, f, g, h, i, j, k, l, m, o, p, Q };
