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
export { a, b, c, d, e, f };
