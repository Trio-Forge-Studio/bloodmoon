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
export { a, b, c, d, e, f };
