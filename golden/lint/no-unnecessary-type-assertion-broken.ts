// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: without the assertion a variable is more, a call may infer something else, or the next line or the word before belongs to the value
declare const n: number;
declare const maybe: number | undefined;
declare const loose: boolean;
declare function same<V>(v: V): V;
declare function use(...args: Array<unknown>): number;
let a: number | undefined = maybe!;
let b: number | undefined = maybe as number;
b = maybe as number;
use(same({ a: n as number | undefined }));
const c = <number>n;
const d = use as (...args: Array<unknown>) => number
(n > 1 ? use : use)(1);
function e() { return<number>n; }
use(loose === (loose ?? n > 1) as unknown as boolean);
let f = (loose ? "a" : "b") as "a" | "b";
if (n!in [1]) use(1);
declare const some: { x: number; y?: string };
function g({ x = 1 } = {} as { x?: number }) { return x; }
function h({ x = undefined } = {} as { x?: number }) { return x; }
function i({ x } = {} as { x?: number }) { return x; }
function j({ x } = some as { x: number }) { return x; }
function k({ x: { y = 1 } = {} } = {} as { x?: { y?: number } }) { return y; }
function l([y = 1] = [] as Array<number>) { return y; }
const { x: m = 1 } = {} as { x?: number };
declare const opt: { x?: number };
declare function take(f: (v: { x?: number }) => void): void;
function o({ x = 1 } = opt as { x: number }, { y = "" } = some as { y: string }, {} = {} as { x?: number }) { return [x, y]; }
const p = ({ x = 1 } = {} as { x?: number }): number => x;
take(({ x = 1 } = {} as { x?: number }) => print(x));
take(function ({ x = 1 } = {} as { x: number }) { print(x); });
class Q { constructor({ x = 1 } = {} as { x?: number }) { print(x); } r({ ...x } = {} as { x?: number }) { print(x); } }
export { a, b, c, d, e, f, g, h, i, j, k, l, m, o, p, Q };
